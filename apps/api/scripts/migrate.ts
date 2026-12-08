import { loadConfig } from '../src/config.js';
import { createDb } from '../src/db.js';
import { migrate } from '../src/migrate.js';

const db = createDb(loadConfig().DATABASE_URL);
const applied = await migrate(db, console.log);
console.log(applied.length ? `${applied.length} migration(s) applied` : 'Database is up to date');
await db.end();
