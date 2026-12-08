import { createDb, type Db } from '../src/db.js';
import { migrate } from '../src/migrate.js';
import { seed } from '../src/seed.js';

export const TEST_DATABASE_URL = process.env.TEST_DATABASE_URL ?? 'postgres://ryze:ryze@localhost:5432/ryze_test';

/** Empties the test database, applies every migration and loads the seed data. */
export async function freshDb(): Promise<Db> {
  if (!/test/.test(new URL(TEST_DATABASE_URL).pathname)) throw new Error('Refusing to reset a database whose name lacks "test"');
  const db = createDb(TEST_DATABASE_URL);
  await db.query('drop schema public cascade; create schema public;');
  await migrate(db);
  await seed(db);
  return db;
}

let n = 0;
export async function makeUser(db: Db, fields: Record<string, unknown> = {}): Promise<string> {
  n++;
  const cols = ['google_sub', 'email', 'display_name', ...Object.keys(fields)];
  const vals = [`sub-${n}-${Date.now()}`, `user${n}-${Date.now()}@example.com`, `User ${n}`, ...Object.values(fields)];
  const { rows } = await db.query<{ id: string }>(
    `insert into users (${cols.join(', ')}) values (${cols.map((_, i) => `$${i + 1}`).join(', ')}) returning id`, vals);
  return rows[0]!.id;
}
