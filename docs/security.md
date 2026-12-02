# Security

This project is **not** security-complete. There is no backend or authentication yet.

## Risks considered

XSS, SQL injection, credential theft and brute force, CSRF, broken access control (including IDOR),
mass assignment, price and quantity manipulation, overselling, and exposure of personal data.

## Implemented now

| Control | Detail |
|---|---|
| XSS | React escaping; no `dangerouslySetInnerHTML`; no HTML built from input |
| CSP | Added to production builds as a meta tag (`vite.config.ts`) |
| Input limits | URL parameters validated; search capped at 100 characters |
| Privacy | Newsletter sends and stores nothing; fonts are self-hosted |
| Data integrity | Database constraints for stock, quantities, totals, payment state, uniqueness |
| Secrets | None in the repository; `.env` ignored |
| Cart storage | localStorage holds only book ids and quantities, validated on load |
| Checkout privacy | Address, phone and email are never stored; only a first name and order lines in sessionStorage |
| Headers | `public/_headers` for Cloudflare (CSP, frame-ancestors, nosniff) |

## Planned authentication and authorisation (not implemented)

- Server-side sessions in an `HttpOnly`, `Secure`, `SameSite=Lax` cookie. Scripts cannot read it,
  and logout invalidates it. Cookies are sent automatically, so Spring Security CSRF protection
  stays on. XSS could still act as the signed-in user, so XSS defence remains essential.
- New session id at login; idle and absolute timeouts.
- Passwords hashed with BCrypt; minimum 12 characters, at most 72 bytes (BCrypt's limit).
- Rate limits on login and registration, by account and address; generic failure messages.
- Roles CUSTOMER and ADMIN, enforced on the server. Customer queries filter by the signed-in
  user id, so another customer's order returns 404.
- Registration DTO has no role field.

## Planned for SQL injection and APIs

Spring Data JPA with bound parameters; allow-listed sort fields; DTO validation; request size
limits; restricted CORS; no stack traces in responses.

## Personal information and POPIA

Planned data: name, email, password hash, optional phone, addresses, orders. Never logged:
passwords, session ids, addresses. POPIA sets conditions for lawful processing, including
security safeguards (section 19) and breach notification (section 22). See the Information
Regulator: https://inforegulator.org.za. A real launch also needs a privacy notice, retention
and deletion rules, processes for data subject requests, operator agreements, an Information
Officer, and legal review. This document is not legal advice.

## Tests performed

| Test | Result | Note |
|---|---|---|
| 19 logic tests (catalogue, cart, totals, validation) | Passed | In-memory search; says nothing about SQL injection |
| Cart and checkout flow in a browser, 15 scenarios | Passed | With a stand-in router, not the real libraries |
| 12 database constraint checks on PostgreSQL 16 | Passed | |
| Script payload in search URL renders as text | Passed | Local build with a stand-in router |
| CSP blocks an injected inline script | Passed | Same policy, injected by the test build, not by Vite |

Not tested: everything involving authentication, authorisation, IDOR, CSRF, rate limiting,
password hashing, role assignment, SQL injection against an API, and price manipulation.
No dependency audit has been run.

## Remaining deployment considerations

HTTPS and HSTS; CSP and other headers set by the server (including `frame-ancestors`,
`X-Content-Type-Options`, `Referrer-Policy`); least-privilege database account; backups;
dependency updates; monitoring and incident response.
