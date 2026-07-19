-- Create a users table
CREATE EXTENSION IF NOT EXISTS citext;
CREATE TABLE users(
	id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	name VARCHAR(100) NOT NULL,
	email CITEXT NOT NULL UNIQUE, -- or normalized email if perf here is bad
	phone VARCHAR(20) NOT NULL,
	address VARCHAR(200) NOT NULL,
	deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

-- Create a categories table
CREATE TABLE categories(
	id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	name VARCHAR(100) NOT NULL,
	description VARCHAR(500) NOT NULL,
	deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

-- Create a products table with a foreign key to categories
CREATE TABLE products(
	id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	name VARCHAR(100) NOT NULL,
	description VARCHAR(500) NOT NULL,
	price NUMERIC(10, 2) NOT NULL,
	stock INT NOT NULL,
	category_id INT NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
	deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

-- Create an orders table with a foreign key to users
CREATE TYPE order_status AS ENUM ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled');
CREATE TABLE orders(
	id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	total_price BIGINT NOT NULL,
	status order_status NOT NULL DEFAULT 'pending',
	shipping_address VARCHAR(500) NOT NULL,
	user_id INT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
	created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
	deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

-- Create an order_items table linking orders and products
CREATE TABLE order_items(
	id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	quantity INT NOT NULL,
	unit_price NUMERIC(10, 2) NOT NULL,
	order_id INT /*NOT NULL*/ REFERENCES orders(id) ON DELETE SET NULL,
	product_id INT /*NOT NULL*/ REFERENCES products(id) ON DELETE SET NULL,
	deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

-- Create a reviews table linking users and products
CREATE TABLE reviews(
	id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
	rating INT NOT NULL,
	comment VARCHAR(200) NOT NULL,
	user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
	product_id INT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
	created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
	deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL
);

