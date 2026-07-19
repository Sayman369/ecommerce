-- Write a transaction that simulates placing an order
BEGIN;

SELECT stock FROM products AS p WHERE p.id = 16 FOR UPDATE;

INSERT INTO orders (total_price, status, shipping_address, user_id, created_at, deleted_at) VALUES (3 * (SELECT price from products WHERE id = 16), 'confirmed', 'Egypt', 1, NOW(), NULL);

IF (SELECT stock FROM products AS p WHERE p.id = 16 FOR UPDATE) < 3 THEN
	RAISE NOTICE 'Transaction Failed';
	ROLLBACK;
END IF;

UPDATE products AS p SET stock = stock - 3 WHERE p.id = 16;
-- UPDATE orders AS o SET status = 'confirmed' WHERE p.id =;

INSERT INTO order_items (quantity, unit_price, order_id, product_id) VALUES (3, SELECT price from products WHERE id = 16,??, 16);


COMMIT;



