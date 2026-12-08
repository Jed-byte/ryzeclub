import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import type { Db } from '../src/db.js';
import { migrate } from '../src/migrate.js';
import { seed } from '../src/seed.js';
import { generateSessions } from '../src/sessions.js';
import { freshDb, makeUser } from './helpers.js';

let db: Db;
beforeAll(async () => { db = await freshDb(); });
afterAll(async () => { await db.end(); });

const one = async <T = any>(sql: string, params: unknown[] = []) => (await db.query(sql, params)).rows[0] as T;
const clubId = async (slug: string) => (await one<{ id: string }>('select id from clubs where slug = $1', [slug])).id;

describe('migrations and seed', () => {
  it('can be rerun without changes', async () => {
    expect(await migrate(db)).toEqual([]);
    expect((await seed(db)).clubs).toBe(0);
  });

  it('lists Dubai clubs and keeps Abu Dhabi clubs as drafts (D41)', async () => {
    const r = await one(`select count(*) filter (where ci.id = 'dubai' and c.listing_status = 'listed')::int as dubai_listed,
                                count(*) filter (where ci.id = 'abu-dhabi' and c.listing_status = 'draft')::int as ad_draft,
                                count(*)::int as total
                         from clubs c join areas a on a.id = c.area_id join cities ci on ci.id = a.city_id`);
    expect(r.total).toBe(38);
    expect(r.dubai_listed + r.ad_draft).toBe(38);
    expect(r.dubai_listed).toBeGreaterThan(20);
  });

  it('generates UUID v7 keys', async () => {
    const r = await one<{ id: string }>('select uuid_v7()::text as id');
    expect(r.id[14]).toBe('7');
  });
});

describe('session generation', () => {
  it('creates sessions in Dubai time and is safe to rerun', async () => {
    const now = new Date('2026-12-07T00:00:00Z'); // Monday 04:00 in Dubai
    const created = await generateSessions(db, { weeks: 2, now });
    expect(created).toBeGreaterThan(0);
    expect(await generateSessions(db, { weeks: 2, now })).toBe(0);
    // Marina Dawn Runners: Tuesday 05:45 Dubai = Tuesday 01:45 UTC.
    const s = await one(`select starts_at from sessions where club_id = $1 order by starts_at limit 1`, [await clubId('marina-dawn-runners')]);
    expect(new Date(s.starts_at).toISOString()).toBe('2026-12-08T01:45:00.000Z');
  });

  it('does not create sessions for unlisted clubs', async () => {
    const r = await one(`select count(*)::int as n from sessions s join clubs c on c.id = s.club_id where c.listing_status <> 'listed'`);
    expect(r.n).toBe(0);
  });
});

describe('attendance outcome (D42)', () => {
  it('lets the organiser check-in win over "I went"', async () => {
    const session = await one<{ id: string }>('select id from sessions limit 1');
    const u = await makeUser(db);
    await db.query(`insert into session_attendees (session_id, user_id, rsvp_status, rsvp_at, self_confirmed_at)
                    values ($1, $2, 'going', now(), now())`, [session.id, u]);
    const read = async () => (await one('select outcome from session_attendees where session_id = $1 and user_id = $2', [session.id, u])).outcome;
    expect(await read()).toBe('attended');
    await db.query(`update session_attendees set checkin_status = 'absent', checked_in_at = now() where session_id = $1 and user_id = $2`, [session.id, u]);
    expect(await read()).toBe('no_show');
  });
});

describe('rules the database enforces', () => {
  it('counts a streak week once and only on Mondays (D40)', async () => {
    const u = await makeUser(db);
    await db.query(`insert into member_weeks (user_id, week_start, reason) values ($1, '2026-12-07', 'attended')`, [u]);
    await expect(db.query(`insert into member_weeks (user_id, week_start, reason) values ($1, '2026-12-07', 'rest_week')`, [u])).rejects.toThrow();
    await expect(db.query(`insert into member_weeks (user_id, week_start, reason) values ($1, '2026-12-08', 'attended')`, [u])).rejects.toThrow();
  });

  it('requires the poster to confirm everyone pictured agreed (D37)', async () => {
    const u = await makeUser(db);
    await expect(db.query(`insert into posts (club_id, author_id, consent_confirmed) values ($1, $2, false)`,
      [await clubId('marina-dawn-runners'), u])).rejects.toThrow();
  });

  it('only tags people at the session who said yes to photos', async () => {
    const session = await one<{ id: string; club_id: string }>('select id, club_id from sessions order by starts_at limit 1 offset 1');
    const author = await makeUser(db);
    const yes = await makeUser(db, { photo_consent: 'yes' });
    const no = await makeUser(db, { photo_consent: 'no' });
    const absent = await makeUser(db, { photo_consent: 'yes' });
    for (const u of [yes, no]) {
      await db.query(`insert into session_attendees (session_id, user_id, rsvp_status, rsvp_at) values ($1, $2, 'going', now())`, [session.id, u]);
    }
    const post = await one<{ id: string }>(`insert into posts (club_id, session_id, author_id, consent_confirmed) values ($1, $2, $3, true) returning id`,
      [session.club_id, session.id, author]);
    const photo = await one<{ id: string }>(`insert into photos (post_id, storage_key, width, height) values ($1::uuid, 'k/' || $1::text, 800, 600) returning id`, [post.id]);
    await db.query('insert into photo_tags (photo_id, user_id) values ($1, $2)', [photo.id, yes]);
    await expect(db.query('insert into photo_tags (photo_id, user_id) values ($1, $2)', [photo.id, no])).rejects.toThrow(/agreed/);
    await expect(db.query('insert into photo_tags (photo_id, user_id) values ($1, $2)', [photo.id, absent])).rejects.toThrow(/session/);
  });

  it('makes a report point at exactly one thing', async () => {
    const club = await clubId('marina-dawn-runners');
    await db.query(`insert into reports (club_id, reason) values ($1, 'Wrong time')`, [club]);
    await expect(db.query(`insert into reports (reason) values ('Nothing')`)).rejects.toThrow();
  });

  it('makes co-organiser invites single-use and expiring (FR-34)', async () => {
    const club = await clubId('marina-dawn-runners');
    await expect(db.query(`insert into club_invites (club_id, kind, token_hash) values ($1, 'co_organiser', 'h1')`, [club])).rejects.toThrow();
    await db.query(`insert into club_invites (club_id, kind, token_hash, max_uses, expires_at) values ($1, 'co_organiser', 'h2', 1, now() + interval '7 days')`, [club]);
    await expect(db.query(`update club_invites set use_count = 2 where token_hash = 'h2'`)).rejects.toThrow();
  });

  it('sends each message at most once', async () => {
    const u = await makeUser(db);
    const ins = () => db.query(`insert into outbound_messages (user_id, channel, template, dedupe_key) values ($1::uuid, 'email', 'reminder', 'reminder:x:' || $1::text)`, [u]);
    await ins();
    await expect(ins()).rejects.toThrow();
  });

  it('allows WhatsApp only with a phone number', async () => {
    await expect(makeUser(db, { whatsapp_opt_in: true })).rejects.toThrow();
    await makeUser(db, { whatsapp_opt_in: true, phone_e164: '+971501234567' });
  });

  it('deletes a person and their personal records together (PDPL)', async () => {
    const u = await makeUser(db);
    await db.query(`insert into consent_records (user_id, kind, granted, policy_version, source) values ($1, 'terms', true, '2026-12', 'signup')`, [u]);
    await db.query(`insert into member_weeks (user_id, week_start, reason) values ($1, '2026-11-30', 'attended')`, [u]);
    await db.query('delete from users where id = $1', [u]);
    const r = await one(`select (select count(*) from consent_records where user_id = $1)::int + (select count(*) from member_weeks where user_id = $1)::int as n`, [u]);
    expect(r.n).toBe(0);
  });
});
