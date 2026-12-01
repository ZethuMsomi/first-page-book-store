# Requirements

Status: **Done** (written, see testing notes in security.md and roadmap), **Planned**.

| Area | Requirement | Status |
|---|---|---|
| Storefront | Navigation, mobile menu, homepage sections, footer | Done |
| Storefront | Newsletter form (demo, stores nothing) | Done |
| Catalogue | Search, category/author/price filters, sorting, pagination, stock | Done |
| Details | Book information and related books | Done |
| Details | Quantity selection and add to cart | Planned |
| Cart | Add, update, remove; server-calculated totals | Planned |
| Checkout | Address, delivery, review, simulated payment outcomes, order reference | Planned |
| Accounts | Registration, login/logout, profile, addresses, orders | Planned |
| Admin | Statistics, books, categories, authors, inventory, orders | Planned |

## Demonstration delivery values

Standard R75 (3-5 business days), Express R120 (1-2 business days), Collection free.

## Business rules (enforced by the backend, planned)

No purchase of unavailable or deactivated books; quantities 1-99; totals calculated by the server;
failed or cancelled payments never complete an order; stock reduced safely on confirmation;
registration always creates a CUSTOMER.
