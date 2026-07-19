-- Get all active products with their category name
SELECT p.name, p.description, p.price, p.stock, c.name FROM products AS p INNER JOIN categories AS c ON p.category_id = c.id WHERE p.deleted_at IS NULL

-- Get all products in a specific category
SELECT p.name, p.description, p.price, p.stock, c.name FROM products AS p INNER JOIN categories AS c ON p.category_id = c.id WHERE p.deleted_at IS NULL AND c.name LIKE 'Laptops'

-- Get all orders for a specific user
SELECT o.total_price, o.status, o.shipping_address, u.name FROM orders AS o INNER JOIN users AS u ON o.user_id = u.id WHERE u.deleted_at IS NULL AND o.deleted_at IS NULL AND u.id = 1

-- Get all items in a specific order including product name
SELECT o.id, p.name, oi.quantity, oi.unit_price FROM order_items AS oi INNER JOIN orders AS o ON oi.order_id = o.id iNNER JOIN products AS p ON oi.product_id = p.id WHERE o.deleted_at IS NULL AND o.id = 5

-- Get all reviews for a specific product including reviewer name
SELECT u.name, p.name, r.rating, r.comment FROM reviews AS r INNER JOIN products AS p ON r.product_id = p.id INNER JOIN users AS u ON r.user_id = u.id WHERE u.deleted_at IS NULL AND p.deleted_at IS NULL AND r.deleted_at IS NULL AND p.id = 17

-- Total orders and total revenue grouped by order status
SELECT o.status, SUM(o.total_price) AS total_revenue, COUNT(o.id) AS total_orders FROM orders AS o GROUP BY o.status

-- Top 5 best-selling products by quantity sold
SELECT p.name, SUM(oi.quantity) AS total_quantity FROM products AS p INNER JOIN order_items AS oi ON oi.product_id = p.id GROUP BY p.name ORDER BY total_quantity DESC LIMIT 5

-- Average rating per product — only include products with 2 or more reviews
SELECT p.name, AVG(r.rating), COUNT(r.id) AS total_reviews FROM reviews as r INNER JOIN products AS p ON r.product_id = p.id GROUP BY p.name HAVING COUNT(r.id) > 1

-- All users who have never placed an order
SELECT DISTINCT u.name  FROM users AS u LEFT JOIN orders AS o ON u.id = o.user_id WHERE o.id IS NULL

-- Most recent order per user
SELECT u.name, MAX(o.created_at) AS recent_order_date FROM users AS u INNER JOIN orders AS o ON o.user_id = u.id GROUP BY u.id, u.name

-- Total revenue per category
SELECT c.name, SUM(oi.quantity * oi.unit_price) AS revenue FROM order_items AS oi INNER JOIN products as p ON oi.product_id = p.id INNER JOIN categories AS c ON p.category_id = c.id GROUP BY c.name

-- Products with low stock that have been ordered at least once
SELECT p.name, p.stock, COUNT(DISTINCT oi.order_id) FROM products AS p INNER JOIN order_items AS oi ON p.id = oi.product_id  GROUP BY p.id, p.name HAVING COUNT(DISTINCT oi.order_id) > 0 AND p.stock < 10

-- Using a CTE: rank users by total amount spent
WITH rank_users_total_amount AS (SELECT u.name, SUM(o.total_price) AS total_amount FROM users AS u LEFT JOIN orders AS o ON u.id = o.user_id GROUP BY u.id,u.name ORDER BY total_amount DESC NULLS LAST) SELECT * FROM rank_users_total_amount

-- Using ROW_NUMBER window function: top 1 most expensive product per category
-- https://neon.com/postgresql/window-function/row_number
-- WITH expensive_product_per_category AS(SELECT DISTINCT ON(price) price, name ,category_id FROM products)
-- SELECT p.price, c.name, ROW_NUMBER() OVER(ORDER BY p.price DESC) 
-- FROM expensive_product_per_category as p INNER JOIN categories AS c ON category_id = c.id 












