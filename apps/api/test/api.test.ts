import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { buildApp } from '../src/app.js';
import type { Db } from '../src/db.js';
import { generateSessions } from '../src/sessions.js';
import { freshDb } from './helpers.js';

let db: Db;
let app: ReturnType<typeof buildApp>;
beforeAll(async () => {
  db = await freshDb();
  await generateSessions(db, { weeks: 2 });
  app = buildApp(db);
});
afterAll(async () => { await app.close(); await db.end(); });

describe('API', () => {
  it('reports health', async () => {
    const res = await app.inject('/health');
    expect(res.json()).toEqual({ ok: true });
  });

  it('lists only live clubs with their next session', async () => {
    const { clubs } = (await app.inject('/v1/clubs')).json();
    expect(clubs.length).toBeGreaterThan(20);
    expect(clubs.every((c: any) => !['corniche', 'saadiyat', 'yas-island', 'al-reem-island', 'khalifa-city'].includes(c.area))).toBe(true);
    expect(clubs.find((c: any) => c.slug === 'marina-dawn-runners').next_session_at).toBeTruthy();
  });

  it('filters by activity, area, level, ladies only and price', async () => {
    const get = async (q: string) => (await app.inject(`/v1/clubs?${q}`)).json().clubs as any[];
    expect((await get('activity=running')).every((c) => c.activity === 'running')).toBe(true);
    expect((await get('area=marina')).every((c) => c.area === 'marina')).toBe(true);
    expect((await get('level=new')).every((c) => c.levels.includes('new'))).toBe(true);
    const ladies = await get('ladiesOnly=true');
    expect(ladies.length).toBeGreaterThan(0);
    expect(ladies.every((c) => c.ladies_only)).toBe(true);
    expect((await get('free=true')).every((c) => c.price_aed === 0)).toBe(true);
    expect((await get('pillar=mind')).every((c) => c.pillar === 'mind')).toBe(true);
  });

  it('sorts by distance when given a location', async () => {
    const { clubs } = (await app.inject('/v1/clubs?near=25.0805,55.1403')).json();
    expect(clubs[0].area).toBe('marina');
    expect(clubs[0].distance_m).toBe(0);
  });

  it('rejects a bad query', async () => {
    expect((await app.inject('/v1/clubs?near=dubai')).statusCode).toBe(400);
  });

  it('returns a club page with schedule and upcoming sessions', async () => {
    const res = await app.inject('/v1/clubs/marina-dawn-runners');
    expect(res.statusCode).toBe(200);
    const body = res.json();
    expect(body.club.name).toBe('Marina Dawn Runners');
    expect(body.club.id).toBeUndefined();
    expect(body.schedule.map((s: any) => s.weekday)).toEqual([2, 4, 6]);
    expect(body.upcoming.length).toBeGreaterThan(0);
  });

  it('hides unlisted clubs', async () => {
    const { rows } = await db.query(`select slug from clubs where listing_status = 'draft' limit 1`);
    expect((await app.inject(`/v1/clubs/${rows[0].slug}`)).statusCode).toBe(404);
    expect((await app.inject('/v1/clubs/no-such-club')).statusCode).toBe(404);
  });
});
