
-- View for Selecting all items in a specific order including product name
CREATE VIEW order_details AS SELECT o.id, p.name, oi.quantity, oi.unit_price FROM order_items AS oi INNER JOIN orders AS o ON oi.order_id = o.id iNNER JOIN products AS p ON oi.product_id = p.id WHERE o.deleted_at IS NULL AND o.id = 5

-- View for Selecting all active products with their category name
CREATE VIEW product_details AS SELECT p.name AS product_name, p.description, p.price, p.stock, c.name AS category_name FROM products AS p INNER JOIN categories AS c ON p.category_id = c.id WHERE p.deleted_at IS NULL

--View for Selceting confirmed orders
CREATE VIEW confirmed_orders AS SELECT o.id AS order_id, o.status, o.total_price, u.name, u.phone, o.shipping_address FROM orders AS o INNER JOIN users AS u ON o.user_id = u.id WHERE o.status = 'confirmed'

-- Function for Adding Product
CREATE FUNCTION add_product(
    p_name VARCHAR,
	p_description VARCHAR,
    p_price NUMERIC,
    p_stock INT,
	p_category_id INT
) 
RETURNS INT 
AS $$
DECLARE
    product_id INT;
BEGIN
    INSERT INTO products (name, description, price, stock, category_id)
    VALUES (p_name, p_description, p_price, p_stock, p_category_id)
    RETURNING id INTO product_id;
    
    RETURN product_id;
END;
$$ LANGUAGE plpgsql;


-- Function for selecting product average rating
CREATE FUNCTION get_product_average_rating(p_product_id INTEGER)
RETURNS NUMERIC
AS $$
DECLARE
    average_rating NUMERIC;
BEGIN
    SELECT AVG(rating) AS average_rating
	FROM reviews
	WHERE product_id = p_product_id
	AND deleted_at IS NULL;
	
    RETURN average_rating;
END;
$$ LANGUAGE plpgsql;






