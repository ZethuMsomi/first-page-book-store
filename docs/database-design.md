# Database design

Source of truth: `backend/src/main/resources/db/migration/V1__create_schema.sql` (Flyway naming;
so far applied with `psql`, not yet by Flyway).

## Relationships

- User many-to-many Role (`user_roles`)
- User one-to-many Address and Order; one-to-one Cart
- Cart one-to-many CartItem; each item refers to a Book
- Book many-to-many Author and Category
- Order one-to-many OrderItem

## Integrity rules

- Email unique ignoring case; ISBN, slug and order reference unique.
- Stock cannot be negative; prices positive; quantities 1-99.
- `total = subtotal + delivery fee`.
- Fulfilment statuses require a successful payment.
- Delivery orders require an address.
- Order items copy title and unit price. Orders copy the address.
- Sold books cannot be deleted; set `active = false`.

## Rules the database does not enforce (service layer, planned)

Subtotal matches the items; delivery fee matches the option; valid status transitions;
users get a role; stock is locked or version-checked during purchase.

## Open point

Account deletion: orders reference users, so a user with orders cannot be deleted. Plan an
anonymisation step and a retention period.
