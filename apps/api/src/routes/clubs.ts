import type { FastifyInstance } from 'fastify';
import { z } from 'zod';
import type { Db } from '../db.js';

const ListQuery = z.object({
  pillar: z.string().optional(),
  activity: z.string().optional(),
  area: z.string().optional(),
  level: z.string().optional(),
  weekday: z.coerce.number().int().min(0).max(6).optional(),
  ladiesOnly: z.enum(['true', 'false']).transform((v) => v === 'true').optional(),
  free: z.enum(['true', 'false']).transform((v) => v === 'true').optional(),
  q: z.string().trim().max(80).optional(),
  near: z.string().regex(/^-?\d+(\.\d+)?,-?\d+(\.\d+)?$/, 'near must be "lat,lng"').optional(),
  limit: z.coerce.number().int().min(1).max(100).default(50),
});

export function clubRoutes(app: FastifyInstance, db: Db) {
  app.get('/v1/clubs', async (req, reply) => {
    const parsed = ListQuery.safeParse(req.query);
    if (!parsed.success) return reply.code(400).send({ error: 'bad_query', issues: parsed.error.issues });
    const f = parsed.data;
    const [lat, lng] = f.near ? f.near.split(',').map(Number) : [null, null];
    const { rows } = await db.query(
      `select c.slug, c.name, c.activity_id as activity, act.pillar_id as pillar, c.area_id as area,
              ar.name as area_name, c.price_aed, c.women_only as ladies_only, c.level_note,
              (select array_agg(l.code order by l.sort_order) from club_levels cl
                 join activity_levels l on l.id = cl.level_id where cl.club_id = c.id) as levels,
              ns.starts_at as next_session_at, ns.title as next_session_title,
              case when $8::float8 is null then null
                   else round(st_distance(ar.centre, st_makepoint($9, $8)::geography))::int end as distance_m
       from clubs c
       join activities act on act.id = c.activity_id
       join areas ar on ar.id = c.area_id
       join cities ci on ci.id = ar.city_id and ci.is_live
       left join lateral (
         select starts_at, title from sessions s
         where s.club_id = c.id and s.status = 'scheduled' and s.starts_at > now()
         order by starts_at limit 1) ns on true
       where c.listing_status = 'listed'
         and ($1::text is null or act.pillar_id = $1)
         and ($2::text is null or c.activity_id = $2)
         and ($3::text is null or c.area_id = $3)
         and ($4::text is null or exists (select 1 from club_levels cl join activity_levels l on l.id = cl.level_id
                                          where cl.club_id = c.id and l.code = $4))
         and ($5::int is null or exists (select 1 from schedule_slots ss where ss.club_id = c.id and ss.weekday = $5))
         and ($6::boolean is null or c.women_only = $6)
         and ($7::boolean is null or not $7 or c.price_aed = 0)
         and ($10::text is null or c.name ilike '%' || $10 || '%' or act.name ilike '%' || $10 || '%' or ar.name ilike '%' || $10 || '%')
       order by distance_m nulls last, ns.starts_at nulls last, c.name
       limit $11`,
      [f.pillar ?? null, f.activity ?? null, f.area ?? null, f.level ?? null, f.weekday ?? null,
        f.ladiesOnly ?? null, f.free ?? null, lat, lng, f.q || null, f.limit]);
    return { clubs: rows };
  });

  app.get<{ Params: { slug: string } }>('/v1/clubs/:slug', async (req, reply) => {
    const { rows } = await db.query(
      `select c.id, c.slug, c.name, c.activity_id as activity, act.name as activity_name, act.pillar_id as pillar,
              c.area_id as area, ar.name as area_name, ci.timezone, c.description, c.level_note, c.what_to_bring,
              c.price_aed, c.price_note, c.payment_url, c.women_only as ladies_only,
              c.instagram_url, c.whatsapp_url, c.last_confirmed_at,
              (select array_agg(l.code order by l.sort_order) from club_levels cl
                 join activity_levels l on l.id = cl.level_id where cl.club_id = c.id) as levels
       from clubs c
       join activities act on act.id = c.activity_id
       join areas ar on ar.id = c.area_id
       join cities ci on ci.id = ar.city_id and ci.is_live
       where c.slug = $1 and c.listing_status = 'listed'`, [req.params.slug]);
    const club = rows[0];
    if (!club) return reply.code(404).send({ error: 'not_found' });
    const [schedule, sessions] = await Promise.all([
      db.query(
        `select s.weekday, to_char(s.start_time, 'HH24:MI') as time, s.duration_min, s.title, s.note, s.capacity,
                v.name as meeting_point, v.directions
         from schedule_slots s join venues v on v.id = s.venue_id
         where s.club_id = $1 and (s.valid_until is null or s.valid_until >= current_date)
         order by (s.weekday + 6) % 7, s.start_time`, [club.id]),
      db.query(
        `select s.id, s.starts_at, s.ends_at, s.title, s.note, s.capacity, s.status, v.name as meeting_point,
                (select count(*)::int from session_attendees a where a.session_id = s.id and a.rsvp_status = 'going') as going
         from sessions s join venues v on v.id = s.venue_id
         where s.club_id = $1 and s.starts_at > now()
         order by s.starts_at limit 10`, [club.id]),
    ]);
    const { id: _id, ...publicClub } = club;
    return { club: publicClub, schedule: schedule.rows, upcoming: sessions.rows };
  });
}
