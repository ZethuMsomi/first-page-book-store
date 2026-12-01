-- First Page schema. Money is stored as whole cents.
-- Once this migration has been applied anywhere shared, never edit it: add V2.

CREATE TABLE roles (
    id    SMALLINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name  VARCHAR(20) NOT NULL UNIQUE CHECK (name IN ('CUSTOMER', 'ADMIN'))
);
INSERT INTO roles (name) VALUES ('CUSTOMER'), ('ADMIN');

CREATE TABLE users (
    id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email          VARCHAR(254) NOT NULL,
    password_hash  VARCHAR(100) NOT NULL,
    full_name      VARCHAR(120) NOT NULL CHECK (btrim(full_name) <> ''),
    phone          VARCHAR(20),
    created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- Emails are unique regardless of capital letters.
CREATE UNIQUE INDEX users_email_unique ON users (lower(email));

CREATE TABLE user_roles (
    user_id  BIGINT   NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    role_id  SMALLINT NOT NULL REFERENCES roles (id),
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE addresses (
    id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id      BIGINT       NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    recipient    VARCHAR(120) NOT NULL,
    line1        VARCHAR(160) NOT NULL,
    line2        VARCHAR(160),
    suburb       VARCHAR(100),
    city         VARCHAR(100) NOT NULL,
    province     VARCHAR(50)  NOT NULL,
    postal_code  VARCHAR(4)   NOT NULL CHECK (postal_code ~ '^[0-9]{4}$')
);
CREATE INDEX addresses_user_idx ON addresses (user_id);

CREATE TABLE books (
    id              BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug            VARCHAR(160)  NOT NULL UNIQUE,
    title           VARCHAR(200)  NOT NULL,
    description     VARCHAR(4000) NOT NULL,
    isbn            CHAR(13)      NOT NULL UNIQUE CHECK (isbn ~ '^[0-9]{13}$'),
    publisher       VARCHAR(160)  NOT NULL,
    published_on    DATE          NOT NULL,
    price_cents     INTEGER       NOT NULL CHECK (price_cents > 0),
    stock_quantity  INTEGER       NOT NULL CHECK (stock_quantity >= 0),
    cover_url       VARCHAR(500)  NOT NULL,
    active          BOOLEAN       NOT NULL DEFAULT TRUE,
    version         BIGINT        NOT NULL DEFAULT 0
);
CREATE INDEX books_title_idx ON books (lower(title));
CREATE INDEX books_published_idx ON books (published_on DESC) WHERE active;
CREATE INDEX books_price_idx ON books (price_cents) WHERE active;

CREATE TABLE authors (
    id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name  VARCHAR(160) NOT NULL UNIQUE
);

CREATE TABLE categories (
    id    BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    slug  VARCHAR(80)  NOT NULL UNIQUE,
    name  VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE book_authors (
    book_id    BIGINT NOT NULL REFERENCES books (id) ON DELETE CASCADE,
    author_id  BIGINT NOT NULL REFERENCES authors (id),
    PRIMARY KEY (book_id, author_id)
);
CREATE INDEX book_authors_author_idx ON book_authors (author_id);

CREATE TABLE book_categories (
    book_id      BIGINT NOT NULL REFERENCES books (id) ON DELETE CASCADE,
    category_id  BIGINT NOT NULL REFERENCES categories (id),
    PRIMARY KEY (book_id, category_id)
);
CREATE INDEX book_categories_category_idx ON book_categories (category_id);

CREATE TABLE carts (
    id       BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id  BIGINT NOT NULL UNIQUE REFERENCES users (id) ON DELETE CASCADE
);

CREATE TABLE cart_items (
    cart_id   BIGINT  NOT NULL REFERENCES carts (id) ON DELETE CASCADE,
    book_id   BIGINT  NOT NULL REFERENCES books (id),
    quantity  INTEGER NOT NULL CHECK (quantity BETWEEN 1 AND 99),
    PRIMARY KEY (cart_id, book_id)
);
CREATE INDEX cart_items_book_idx ON cart_items (book_id);

CREATE TABLE orders (
    id                  BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    reference           VARCHAR(30) NOT NULL UNIQUE,
    user_id             BIGINT      NOT NULL REFERENCES users (id),
    status              VARCHAR(20) NOT NULL CHECK (status IN
        ('PENDING_PAYMENT', 'PAYMENT_FAILED', 'CONFIRMED', 'PROCESSING', 'SHIPPED', 'COMPLETED', 'CANCELLED')),
    payment_status      VARCHAR(20) NOT NULL CHECK (payment_status IN ('PENDING', 'SUCCEEDED', 'FAILED', 'CANCELLED')),
    delivery_option     VARCHAR(20) NOT NULL CHECK (delivery_option IN ('STANDARD', 'EXPRESS', 'COLLECTION')),
    -- A copy of the address, so later edits do not rewrite order history.
    delivery_address    VARCHAR(700),
    subtotal_cents      BIGINT      NOT NULL CHECK (subtotal_cents > 0),
    delivery_fee_cents  INTEGER     NOT NULL CHECK (delivery_fee_cents >= 0),
    total_cents         BIGINT      NOT NULL,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT orders_total_matches CHECK (total_cents = subtotal_cents + delivery_fee_cents),
    CONSTRAINT orders_address_required CHECK (delivery_option = 'COLLECTION' OR delivery_address IS NOT NULL),
    CONSTRAINT orders_paid_before_fulfilment CHECK (
        status NOT IN ('CONFIRMED', 'PROCESSING', 'SHIPPED', 'COMPLETED') OR payment_status = 'SUCCEEDED')
);
CREATE INDEX orders_user_idx ON orders (user_id, created_at DESC);
CREATE INDEX orders_status_idx ON orders (status);

CREATE TABLE order_items (
    order_id          BIGINT       NOT NULL REFERENCES orders (id) ON DELETE CASCADE,
    book_id           BIGINT       NOT NULL REFERENCES books (id),
    title             VARCHAR(200) NOT NULL,
    unit_price_cents  INTEGER      NOT NULL CHECK (unit_price_cents > 0), -- price at purchase
    quantity          INTEGER      NOT NULL CHECK (quantity BETWEEN 1 AND 99),
    PRIMARY KEY (order_id, book_id)
);
CREATE INDEX order_items_book_idx ON order_items (book_id);
