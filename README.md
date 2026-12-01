# First Page

Every story starts somewhere. A portfolio bookstore for South African readers.

## Status

| Part | State |
|---|---|
| Storefront: home, catalogue, book details | Written; not yet run with real dependencies |
| PostgreSQL schema | Tested on PostgreSQL 16 |
| Cart, checkout, accounts, admin | Not started |
| Spring Boot API, authentication | Not started |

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
