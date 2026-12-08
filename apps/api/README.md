# Ryze Club API

The real app's backend: Node, TypeScript, Fastify and Postgres with PostGIS (D38).
The database design is in `docs/initiatives/initiative-001-community-fitness-dubai/planning/architecture/data-model.md`.

## Run it locally

You need Node 22 and Postgres 16 with PostGIS.

```sh
cp .env.example .env          # then set DATABASE_URL
npm install
npm run migrate               # create the tables
npm run seed                  # reference data plus the prototype's example clubs
npm run sessions:generate     # dated sessions for the next 8 weeks
npm run dev                   # http://localhost:3000
```

`npm run seed -- --reference-only` loads cities, areas, sports, levels and milestones without the example clubs. Use it for production.

## Test

```sh
npm test                      # uses TEST_DATABASE_URL, default postgres://ryze:ryze@localhost:5432/ryze_test
npm run typecheck
```

The tests empty and rebuild the test database. They refuse to run on a database whose name doesn't contain "test".

## What's here

| Path | What it does |
|---|---|
| `migrations/0001_init.sql` | Every table, index and database rule from the data model |
| `src/migrate.ts` | Applies new migrations in order, one transaction each |
| `src/seed.ts`, `src/seed-data/` | Reference data, plus the 38 example clubs extracted from the prototype |
| `src/sessions.ts` | Turns weekly schedules into dated sessions in the city's time zone. Safe to rerun |
| `src/routes/clubs.ts` | `GET /v1/clubs` (browse, filter, nearest first) and `GET /v1/clubs/:slug` (club page) |

## Not built yet

Google sign-in, RSVP and check-in, photos, streaks, reminders and the organiser and curator endpoints.
