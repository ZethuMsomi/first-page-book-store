# Roadmap

| # | Stage | State |
|---|---|---|
| 1 | Inspect and verify setup | Partly: dependencies never installed here |
| 2 | Storefront layout and homepage | Written, needs verification with real dependencies |
| 3 | Catalogue and book details | Written, same |
| 4 | Cart and checkout interface | Done; needs real-dependency verification |
| 5 | Spring Boot setup | Blocked here: no access to Maven Central |
| 6 | Database and migrations | V1 tested with psql; Flyway and seed data pending |
| 7 | Authentication and authorisation | Planned |
| 8 | Connect frontend to API | Planned |
| 9 | Orders and simulated payments | Planned |
| 10 | Admin dashboard | Planned |
| 11-13 | Tests, reviews, documentation | Ongoing |

## Immediate checks

1. `npm install`, `npm test`, `npm run typecheck`, `npm run build`.
2. Commit `package-lock.json`.
3. Check fonts, icons, routing and the CSP in `npm run preview`.
4. Add a linter.
