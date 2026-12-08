import { loadConfig } from '../src/config.js';
import { createDb } from '../src/db.js';
import { seed } from '../src/seed.js';

const db = createDb(loadConfig().DATABASE_URL);
const { clubs } = await seed(db, { exampleClubs: process.argv.includes('--reference-only') ? false : true });
console.log(`Seed done: ${clubs} new example club(s)`);
await db.end();
