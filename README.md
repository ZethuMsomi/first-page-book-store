# First Page

Every story starts somewhere. A portfolio bookstore for South African readers.

## Status

| Part | State |
|---|---|
| Storefront, 40 real books, BookTok section, catalogue, book details | Done |
| Cart (localStorage), checkout, delivery options, simulated payment, confirmation | Done |
| PostgreSQL schema | Tested on PostgreSQL 16 |
| Accounts, admin, Spring Boot API | Not started |

All listings are demonstration only: prices and stock are simulated and nothing is sold.

## Covers

Covers are not in the repository yet. Until you add them, each book shows a plain placeholder.
On a computer with internet access run `npm run covers`. It downloads genuine covers from
Open Library into `public/covers/`. Check the output for any `MISSING` lines, then commit the
images, so the live site never depends on Open Library. Covers belong to their publishers.

## Deploy to Cloudflare

Build command `npm run build`, output directory `dist`. `public/_headers` adds security headers
(including a CSP) and `index.html` handles refreshes on routes such as `/books/verity`:
Cloudflare Pages serves it for unknown paths automatically when there is no `404.html`.
For Workers static assets, set `not_found_handling` to `single-page-application`.

## Run the frontend

Requires Node.js 22.22 or newer.

```bash
npm install
npm test           # catalogue logic (needs no packages)
npm run typecheck
npm run build
npm run dev
```

## Test the database schema

Use an empty, disposable database, with a user allowed to create tables.

```bash
createdb firstpage_test
psql -d firstpage_test -v ON_ERROR_STOP=1 -f backend/src/main/resources/db/migration/V1__create_schema.sql
psql -d firstpage_test -f database/tests/schema_test.sql
dropdb firstpage_test
```

## Regenerate mock data and covers

`node scripts/generate-data.mjs`. All books, people and publishers are invented.

## Documentation

See `docs/`: requirements, architecture, database design, API, security and roadmap.
