# API (planned, nothing implemented)

Base path `/api`. JSON. Errors use RFC 9457 problem details without internal information.

| Method and path | Access |
|---|---|
| GET /books, /books/{slug}, /categories, /authors | Public |
| GET /auth/csrf | Public |
| POST /auth/register, /auth/login | Public, rate limited |
| POST /auth/logout | Signed in |
| GET, PUT /me | Own account |
| GET, POST /me/addresses; PUT, DELETE /me/addresses/{id} | Own addresses |
| GET /me/cart; PUT, DELETE /me/cart/items/{bookId} | Own cart |
| POST /me/orders; GET /me/orders, /me/orders/{reference} | Own orders |
| POST /me/orders/{reference}/payment | Own order, simulated outcome |
| /admin/books, /admin/categories, /admin/authors, /admin/orders, /admin/statistics | ADMIN |

`GET /books` parameters: `q` (max 100), `category`, `author`, `min`, `max`, `sort`
(`newest`, `title`, `price-asc`, `price-desc`), `page`, `size` (capped).

Status codes: 200, 201, 204, 400 validation, 401 not signed in, 403 forbidden,
404 missing or not yours, 409 conflict such as stock, 413 too large, 429 rate limited.

Requests never accept prices, totals, roles or user ids.
