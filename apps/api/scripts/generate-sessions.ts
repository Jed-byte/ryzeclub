import { loadConfig } from '../src/config.js';
import { createDb } from '../src/db.js';
import { generateSessions } from '../src/sessions.js';

const db = createDb(loadConfig().DATABASE_URL);
console.log(`${await generateSessions(db)} session(s) created`);
await db.end();
