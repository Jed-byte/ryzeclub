import type { Db } from './db.js';

/**
 * Creates dated sessions from each listed club's weekly schedule, `weeks` ahead,
 * in the club's city time zone. Safe to rerun: existing sessions are left alone.
 */
export async function generateSessions(db: Db, opts: { weeks?: number; now?: Date } = {}): Promise<number> {
  const weeks = opts.weeks ?? 8;
  const now = opts.now ?? new Date();
  const res = await db.query(
    `with local as (
       select s.*, ci.timezone,
              (d.day::date + s.start_time) at time zone ci.timezone as starts_at
       from schedule_slots s
       join clubs c on c.id = s.club_id and c.listing_status = 'listed'
       join areas a on a.id = c.area_id
       join cities ci on ci.id = a.city_id
       cross join lateral generate_series(
         ($1::timestamptz at time zone ci.timezone)::date,
         ($1::timestamptz at time zone ci.timezone)::date + ($2::int * 7 - 1),
         interval '1 day') as d(day)
       where extract(dow from d.day) = s.weekday
         and d.day::date >= s.valid_from
         and (s.valid_until is null or d.day::date <= s.valid_until)
     )
     insert into sessions (club_id, slot_id, venue_id, starts_at, ends_at, title, note, capacity)
     select club_id, id, venue_id, starts_at, starts_at + make_interval(mins => duration_min), title, note, capacity
     from local
     where starts_at > $1::timestamptz
     on conflict (slot_id, starts_at) do nothing`,
    [now.toISOString(), weeks]);
  return res.rowCount ?? 0;
}
