-- Run against an EMPTY database after V1. Everything is rolled back.
\set ON_ERROR_STOP on
BEGIN;

-- Passes only if the statement is rejected with the expected error type.
CREATE FUNCTION pg_temp.rejects(label TEXT, stmt TEXT, expected TEXT) RETURNS TEXT AS $$
BEGIN
    EXECUTE stmt;
    RAISE EXCEPTION 'FAIL (accepted): %', label;
EXCEPTION WHEN OTHERS THEN
    IF SQLSTATE <> expected THEN
        RAISE EXCEPTION 'FAIL: % (got % %)', label, SQLSTATE, SQLERRM;
    END IF;
    RETURN 'PASS: ' || label;
END $$ LANGUAGE plpgsql;

INSERT INTO users (email, password_hash, full_name) VALUES ('Test@Example.com', 'placeholder-not-a-real-hash', 'Test Reader');
INSERT INTO books (slug, title, description, isbn, publisher, published_on, price_cents, stock_quantity, cover_url)
VALUES ('demo', 'Demo', 'Demo', '9780000000019', 'Demo', '2026-01-01', 10000, 1, '/demo.svg');
INSERT INTO carts (user_id) SELECT id FROM users;
INSERT INTO orders (reference, user_id, status, payment_status, delivery_option, subtotal_cents, delivery_fee_cents, total_cents)
SELECT 'FP-TEST-1', id, 'CONFIRMED', 'SUCCEEDED', 'COLLECTION', 10000, 0, 10000 FROM users;

-- 23505 unique, 23514 check, 23503 foreign key
SELECT pg_temp.rejects('duplicate email, different case', $q$INSERT INTO users (email, password_hash, full_name) VALUES ('test@example.com','x','Other')$q$, '23505');
SELECT pg_temp.rejects('unknown role', $q$INSERT INTO roles (name) VALUES ('SUPERUSER')$q$, '23514');
SELECT pg_temp.rejects('negative stock', $q$UPDATE books SET stock_quantity = -1$q$, '23514');
SELECT pg_temp.rejects('zero price', $q$UPDATE books SET price_cents = 0$q$, '23514');
SELECT pg_temp.rejects('negative cart quantity', $q$INSERT INTO cart_items SELECT c.id, b.id, -2 FROM carts c, books b$q$, '23514');
SELECT pg_temp.rejects('second cart for one user', $q$INSERT INTO carts (user_id) SELECT id FROM users$q$, '23505');
SELECT pg_temp.rejects('wrong order total', $q$UPDATE orders SET total_cents = 1$q$, '23514');
SELECT pg_temp.rejects('failed payment cannot be confirmed', $q$UPDATE orders SET payment_status = 'FAILED'$q$, '23514');
SELECT pg_temp.rejects('delivery without address', $q$UPDATE orders SET delivery_option = 'STANDARD'$q$, '23514');
SELECT pg_temp.rejects('cart item for missing book', $q$INSERT INTO cart_items SELECT id, 999999, 1 FROM carts$q$, '23503');

-- The purchase price stays the same when the book price changes.
INSERT INTO order_items SELECT o.id, b.id, b.title, b.price_cents, 1 FROM orders o, books b;
UPDATE books SET price_cents = 99900;
SELECT CASE WHEN unit_price_cents = 10000 THEN 'PASS' ELSE 'FAIL' END || ': purchase price preserved' FROM order_items;
SELECT pg_temp.rejects('deleting a sold book', $q$DELETE FROM books$q$, '23503');

ROLLBACK;
