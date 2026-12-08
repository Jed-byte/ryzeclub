import Fastify from 'fastify';
import type { Db } from './db.js';
import { clubRoutes } from './routes/clubs.js';

export function buildApp(db: Db, opts: { logger?: boolean } = {}) {
  const app = Fastify({ logger: opts.logger ?? false });
  app.get('/health', async () => {
    await db.query('select 1');
    return { ok: true };
  });
  clubRoutes(app, db);
  return app;
}
