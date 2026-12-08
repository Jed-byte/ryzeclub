import type { Db } from './db.js';
import { activities, areas, cities, defaultLevels, milestones, pillars } from './seed-data/reference.js';
import prototypeClubs from './seed-data/prototype-clubs.json' with { type: 'json' };

type SeedClub = {
  key: string; name: string; sport: string; area: string; levels: string[]; priceAed: number;
  priceNote: string | null; levelNote: string; description: string; whatToBring: string;
  ladiesOnly: boolean; setting: 'indoor' | 'outdoor' | 'both';
  schedule: { weekday: number; time: string; title: string; note: string | null; place: string; capacity: number | null }[];
};

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Loads reference data, then the prototype's example clubs. Safe to run more than once. */
export async function seed(db: Db, opts: { exampleClubs?: boolean } = {}): Promise<{ clubs: number }> {
  const client = await db.connect();
  try {
    await client.query('begin');
    for (const c of cities) {
      await client.query(
        `insert into cities (id, name, timezone, is_live) values ($1, $2, $3, $4)
         on conflict (id) do update set name = excluded.name, timezone = excluded.timezone`,
        [c.id, c.name, c.timezone, c.isLive]);
    }
    for (const a of areas) {
      await client.query(
        `insert into areas (id, city_id, name, centre) values ($1, $2, $3, st_makepoint($5, $4)::geography)
         on conflict (id) do update set name = excluded.name, centre = excluded.centre`,
        [a.id, a.city, a.name, a.lat, a.lng]);
    }
    for (const [i, p] of pillars.entries()) {
      await client.query(
        `insert into activity_pillars (id, name, line, sort_order) values ($1, $2, $3, $4)
         on conflict (id) do update set name = excluded.name, line = excluded.line, sort_order = excluded.sort_order`,
        [p.id, p.name, p.line, i]);
    }
    for (const [i, a] of activities.entries()) {
      await client.query(
        `insert into activities (id, pillar_id, name, session_noun, level_label, sort_order) values ($1, $2, $3, $4, $5, $6)
         on conflict (id) do update set pillar_id = excluded.pillar_id, name = excluded.name,
           session_noun = excluded.session_noun, level_label = excluded.level_label, sort_order = excluded.sort_order`,
        [a.id, a.pillar, a.name, a.noun, a.levelLabel ?? 'Level', i]);
      for (const [j, l] of defaultLevels.entries()) {
        await client.query(
          `insert into activity_levels (activity_id, code, name, sort_order) values ($1, $2, $3, $4)
           on conflict (activity_id, code) do nothing`,
          [a.id, l.code, l.name, j]);
      }
    }
    for (const m of milestones) {
      await client.query(
        `insert into milestones (code, kind, threshold, name) values ($1, $2, $3, $4) on conflict (code) do nothing`,
        [m.code, m.kind, m.threshold, m.name]);
    }

    let clubs = 0;
    if (opts.exampleClubs !== false) {
      const list = prototypeClubs as SeedClub[];
      const areaId = new Map(areas.map((a) => [a.name, a.id]));
      for (const c of list) {
        const area = areaId.get(c.area);
        if (!area) throw new Error(`Unknown area "${c.area}" for ${c.name}`);
        const res = await client.query<{ id: string }>(
          `insert into clubs (slug, name, activity_id, area_id, description, level_note, what_to_bring,
             price_aed, price_note, women_only, listing_status, last_confirmed_at)
           select $1, $2, $3, $4, $5, $6, $7, $8, $9, $10,
             case when ci.is_live then 'listed' else 'draft' end, now()
           from areas a join cities ci on ci.id = a.city_id where a.id = $4
           on conflict (slug) do nothing
           returning id`,
          [slugify(c.name), c.name, c.sport, area, c.description, c.levelNote, c.whatToBring,
            c.priceAed, c.priceNote, c.ladiesOnly]);
        const clubId = res.rows[0]?.id;
        if (!clubId) continue; // already seeded
        clubs++;
        await client.query(
          `insert into club_levels (club_id, level_id)
           select $1, id from activity_levels where activity_id = $2 and code = any($3)`,
          [clubId, c.sport, c.levels]);
        const venues = new Map<string, string>();
        for (const s of c.schedule) {
          let venueId = venues.get(s.place);
          if (!venueId) {
            const v = await client.query<{ id: string }>(
              `insert into venues (area_id, name, location, setting)
               select $1, $2, centre, $3 from areas where id = $1 returning id`,
              [area, s.place, c.setting]);
            venueId = v.rows[0]!.id;
            venues.set(s.place, venueId);
          }
          await client.query(
            `insert into schedule_slots (club_id, venue_id, weekday, start_time, title, note, capacity)
             values ($1, $2, $3, $4, $5, $6, $7)`,
            [clubId, venueId, s.weekday, s.time, s.title, s.note, s.capacity]);
        }
      }
    }
    await client.query('commit');
    return { clubs };
  } catch (err) {
    await client.query('rollback');
    throw err;
  } finally {
    client.release();
  }
}
