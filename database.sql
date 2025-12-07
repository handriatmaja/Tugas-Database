-- Database schema and sample data for Toko Online (SQLite)

PRAGMA foreign_keys = ON;

DROP TABLE IF EXISTS order_items;
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS products;
DROP TABLE IF EXISTS categories;

CREATE TABLE categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT
);

CREATE TABLE products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    category_id INTEGER,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

CREATE TABLE orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    order_date DATETIME NOT NULL DEFAULT (CURRENT_TIMESTAMP),
    status TEXT NOT NULL DEFAULT 'PENDING'
);

CREATE TABLE order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price REAL NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
);

-- SAMPLE DATA
INSERT INTO categories (name, description) VALUES
('Electronics', 'Electronic devices and gadgets'),
('Books', 'Printed and digital books'),
('Clothing', 'Apparel and accessories'),
('Home', 'Home and kitchen items'),
('Sports', 'Sports and outdoor equipment'),
('Beauty', 'Beauty and personal care'),
('Toys', 'Toys and games'),
('Groceries', 'Daily groceries'),
('Office', 'Office supplies'),
('Automotive', 'Automotive accessories');

INSERT INTO products (name, description, price, stock, category_id) VALUES
('Smartphone A', 'Budget smartphone', 2500000, 50, 1),
('Laptop B', '15-inch laptop', 8500000, 20, 1),
('Novel C', 'Best-selling novel', 95000, 100, 2),
('T-Shirt D', 'Cotton t-shirt', 75000, 200, 3),
('Blender E', 'Kitchen blender', 350000, 40, 4),
('Football F', 'Official size football', 150000, 60, 5),
('Shampoo G', 'Anti-dandruff shampoo', 45000, 80, 6),
('Toy Car H', 'Mini toy car', 55000, 120, 7),
('Instant Noodles I', 'Pack of 5', 20000, 300, 8),
('Ballpoint Pen J', 'Blue ink pen', 5000, 500, 9);

INSERT INTO orders (customer_name, customer_email, order_date, status) VALUES
('Andi', 'andi@example.com', datetime('now','-5 days'), 'COMPLETED'),
('Budi', 'budi@example.com', datetime('now','-4 days'), 'COMPLETED'),
('Citra', 'citra@example.com', datetime('now','-3 days'), 'PENDING'),
('Dewi', 'dewi@example.com', datetime('now','-2 days'), 'CANCELLED'),
('Eko', 'eko@example.com', datetime('now','-1 days'), 'PENDING'),
('Fajar', 'fajar@example.com', datetime('now','-6 days'), 'COMPLETED'),
('Gita', 'gita@example.com', datetime('now','-7 days'), 'COMPLETED'),
('Hani', 'hani@example.com', datetime('now','-8 days'), 'PENDING'),
('Indra', 'indra@example.com', datetime('now','-9 days'), 'COMPLETED'),
('Joko', 'joko@example.com', datetime('now','-10 days'), 'COMPLETED');

INSERT INTO order_items (order_id, product_id, quantity, unit_price) VALUES
(1, 1, 2, 2500000),
(1, 3, 1, 95000),
(2, 2, 1, 8500000),
(2, 4, 3, 75000),
(3, 5, 1, 350000),
(3, 9, 5, 20000),
(4, 6, 2, 150000),
(5, 7, 4, 45000),
(6, 8, 2, 55000),
(7, 10, 10, 5000),
(8, 1, 1, 2500000),
(9, 2, 1, 8500000),
(10, 3, 2, 95000);
