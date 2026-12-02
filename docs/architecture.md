# Architecture

```
React app --REST (planned)--> Controller -> Service -> Repository -> PostgreSQL
```

A layered monolith: one frontend, one backend, one database.

## Frontend data flow (current)

```
data/books.ts -> services/bookService.ts -> hooks/useAsync.ts -> page -> components
```

1. `data/` holds invented records.
2. `services/` is the only code that imports that data. Functions return Promises, like network calls.
3. `useAsync` turns a Promise into loading, error or success state and ignores outdated answers.
4. Pages pass plain data to components as props.

To connect the API, replace the service function bodies with `fetch` calls. The API must return the
same shapes, or the service maps them.

## Folders

`components/` reusable UI, `layouts/` shared page frame, `pages/` one component per route,
`types/` data shapes, `utils/` pure functions, `styles/` design tokens.
`context/` will be added with the cart.

## Decisions

| Decision | Reason |
|---|---|
| Filter state lives in the URL | Shareable, works with Back, no state library |
| Query logic is a pure function | Testable; the server will take over this job |
| Prices in integer cents | No floating-point rounding errors |
| Native `<dialog>` for the mobile menu | Built-in focus handling and Escape |
| No UI or state library | Fewer concepts and dependencies |

## Planned backend

Packages: `controller`, `service`, `repository`, `entity`, `dto`, `security`, `config`.
Controllers validate request DTOs, services hold business rules and transactions,
repositories use Spring Data JPA. Entities are never returned or bound directly.

## Cart and checkout (frontend)

`utils/cart.ts` (pure reducer and stored-cart validation) -> `context/CartContext.tsx` (state, saved to
localStorage as book ids and quantities only) -> `hooks/useCartLines.ts` (adds book details from the
service) -> `CartPage` and `CheckoutPage`. Totals come from `utils/order.ts`. A placed order summary
(no address, phone or email) is kept in sessionStorage for the confirmation page, and the cart is cleared.
When the API exists, the server must recalculate prices and totals; the browser values are display only.
