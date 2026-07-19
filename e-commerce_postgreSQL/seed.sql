-- users table data seeding
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Steven Ayman', 'stevenayman369@gmail.com', '01204028742','Assiut', NULL);
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Peter Romany', 'peter@gmail.com', '01234526674','Assiut', NULL);
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('John Ashraf', 'john@gmail.com', '01245624689','Cairo', NULL);
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Martina Farah', 'martina@gmail.com', '01105028456','Assiut', NULL);
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Esmail Mohamed', 'esmail@gmail.com', '01007828127','Luxor', NOW());
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Mariam Hany', 'Mariam@gmail.com', '01201345123','Assiut', NULL);
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Rafik Naim', 'rody@gmail.com', '0121288457','Assiut', NULL);
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Mina Remon', 'mina@gmail.com', '01144546586','Assiut', NULL);
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Mostafa Swefy', 'hitman@gmail.com', '01012308123','Giza', NULL);
INSERT INTO users (name, email, phone, address, deleted_at) VALUES ('Jessy Ayman', 'jessy@gmail.com', '01112367123','Assiut', NULL);

-- categories table data seeding
INSERT INTO categories (name, description, deleted_at) VALUES ('Sport', 'Latest Sport Collection', NULL);
INSERT INTO categories (name, description, deleted_at) VALUES ('Mobile', 'Latest Mobiles Collection', NULL);
INSERT INTO categories (name, description, deleted_at) VALUES ('Fashion', 'Latest Fashion Collection', NOW());
INSERT INTO categories (name, description, deleted_at) VALUES ('Supplies', 'Latest Supplies Collection', NULL);
INSERT INTO categories (name, description, deleted_at) VALUES ('Books', 'Latest Books Collection', NULL);
INSERT INTO categories (name, description, deleted_at) VALUES ('Kitchen', 'Latest Kitchen Collection', NULL);
INSERT INTO categories (name, description, deleted_at) VALUES ('TV', 'Latest TV Collection', NULL);
INSERT INTO categories (name, description, deleted_at) VALUES ('Laptops', 'Latest Laptops Collection', NULL);
INSERT INTO categories (name, description, deleted_at) VALUES ('Toys', 'Latest Toys Collection',NULL);
INSERT INTO categories (name, description, deleted_at) VALUES ('Bags', 'Latest Bags Collection', NULL);

-- products table data seeding
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Oppo A6X', 'Dual SIM Ice Blue 4GB RAM 64GB 4G', 7990.00, 38, 2, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Honor X9d', 'Dual SIM 12GB RAM 256GB Reddish Brown with free Honor Choice Earbuds X7e', 24599.00, 2, 2, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('LG 55 inch UHD AI UA8500', '4K Smart TV AI Magic remote HDR10 webOS25 2025 55UA85006LA-AMAE black', 22959.00, 199, 7, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Aero Z1 Plus Electric Kick Scooter', 'Lithium Battery 36V, 1 Year Warranty, Multi Color', 17700.00, 38, 1, NOW());
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Power Full Motor 750W Electric Scooter', '2023 Upgraded Version 55KM/Hr Speed App Controlled 48V 15AH Off-Road Tires , Removeable Comfortable Seat, Super Bright LED 3 Front Lights', 35000.00, 12, 1, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES (E'Rubik\'S Puzzle Cube', 'Anti Slip Matte Stickers Round Edges In Black Color 5.6x5.6x5.6cm', 88.00, 400, 9, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('LAPTOP LENOVO LOQ 15AHP10', 'AMD RYZEN 7 250 RAM 16G DDR5 5600 512 SSD M2 NVME VGA NVIDIA RTX 5060 8G DDR7 15.6 FHD 144HZ 2 YEARS WARRENTY 83JG0095ED English/Arabic luna grey', 58953.05, 13, 8, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('MacBook Pro MX2H3', 'Liquid XDR Retina 14-Inch Display, M4 Pro Chip 12-Core CPU 16-Core GPU Processor/24GB RAM/512GB SSD/macOS(International Version) English Space Black', 118286.00, 12, 8, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('ASUS TUF F16 Gaming Laptop', '16 Inch Full HD (1920x1080) Display, Core i7-14650HX Processor/16GB RAM DDR5/512GB SSD/8GB Nvidia Geforce RTX 5050 Graphics/Windows 11/ English/Arabic Black', 70250.00, 25, 8, NOW());
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Algorithms in C (Third Edition)', 'one of the most respected and widely used books in computer science education', 1502.00, 30, 5, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Advanced Compter Networks', 'Advanced Compter Networks BY Dayanand Ambawade , Deven Shah - PublisherDreamtech Press - Copyright: 2011 - ISBN: 9789350040133', 395.00, 200, 5, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Computer Security Third Edition Ed 3', 'Computer Security, Third Edition ,Ed. :3 BY Dieter Gollmann - Publisher: John Wiley & Sons - CopyRight: 2011 - ISBN: 9780470741153', 1626.00, 1, 5, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Men are from Mars, Women are from Venus', 'The Ultimate Guide to Understanding the Opposite Sex', 147.00, 120, 5, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Relaxed Fit T-shirt For Men', 'Cotton - Half Sleeves Crew Neck Tee', 365.00, 80, 3, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Tommy Hilfiger Monoplay', 'Removable Laptop Pouch Handbag Burgundy TB75', 3199.00, 44, 3, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Blossom Cloud Jacket', 'Fabric: Waterproof and lined with fur. Keep her warm, elegant, and ready for winter adventures', 804.00, 8, 3, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('TANK Power R.O. 7 Stages Water Filter Blue/White', 'New Tank Power – 7 Stage RO Filter with MicroShield Technology, provides healthy premium drinking water as it filters out silt, insects, rust, chlorine, gases, organic materials, taste and odor harmful TDS, viruses, bacteria, heavy metals', 3950.00, 200, 6, NULL);
INSERT INTO products (name, description, price, stock, category_id, deleted_at) VALUES ('Zahran 10 Piece Stewpot', 'ZAHRAN Stainless steel Classic. High quality and Long lasting performance from 18/10 HQ stainless steel From Europe', 6677.00, 150, 6, NULL);

-- orders table data seeding
INSERT INTO orders (total_price, status, shipping_address, user_id, created_at, deleted_at) VALUES (15980, 'pending', 'Egypt, Assiut', 1, NOW(), NULL);
INSERT INTO orders (total_price, status, shipping_address, user_id, created_at, deleted_at) VALUES (47558, 'confirmed', 'Egypt, Assiut', 1, NOW(), NULL);
INSERT INTO orders (total_price, status, shipping_address, user_id, created_at, deleted_at) VALUES (3564, 'shipped', 'Egypt, Assiut', 2, NOW(), NULL);
INSERT INTO orders (total_price, status, shipping_address, user_id, created_at, deleted_at) VALUES (10627, 'delivered', 'Egypt, Assiut', 10, NOW(), NULL);
INSERT INTO orders (total_price, status, shipping_address, user_id, created_at, deleted_at) VALUES (119912, 'cancelled', 'Egypt, Assiut', 3, NOW(), NULL);
INSERT INTO orders (total_price, status, shipping_address, user_id, created_at, deleted_at) VALUES (7900, 'delivered', 'Egypt, Assiut', 4, NOW(), NULL);

-- order_items table data seeding
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (2, 7990.00, 1, 1, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (1, 24599.00, 2, 2, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (1, 22959.00, 2, 3, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (1, 365.00, 3, 14, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (1, 3199.00, 3, 15, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (1, 3950.00, 4, 17, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (1, 6677.00, 4, 18, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (1, 118286.00, 5, 8, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (1, 1626.00, 5, 12, NULL);
INSERT INTO order_items (quantity, unit_price, order_id, product_id, deleted_at) VALUES (2, 3950.00, 6, 17, NULL);


-- reviews table data seeding
INSERT INTO reviews (rating, comment, user_id, product_id, created_at, deleted_at) VALUES (3, 'Useful product but not good material', 10, 17, NOW(), NULL);
INSERT INTO reviews (rating, comment, user_id, product_id, created_at, deleted_at) VALUES (5, 'It really helped my mom alot', 4, 17, NOW(), NULL);
