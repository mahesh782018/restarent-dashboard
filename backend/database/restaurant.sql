# restaurant.sql
-- ===========================================
-- Restaurant Dashboard Database
-- ===========================================

DROP DATABASE IF EXISTS restaurant;
CREATE DATABASE restaurant;

USE restaurant;

-- ===========================================
-- USERS TABLE
-- ===========================================

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

INSERT INTO users(username,password)
VALUES
('admin','admin123');

-- ===========================================
-- MENU TABLE
-- ===========================================

CREATE TABLE menu (

    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    category VARCHAR(100),

    menu VARCHAR(100),

    size VARCHAR(100),

    price DECIMAL(10,2),

    status VARCHAR(50)

);

INSERT INTO menu(name,category,menu,size,price,status)
VALUES
('Chicken Burger','Burger','Food','Regular',5.99,'Available'),
('Veg Burger','Burger','Food','Regular',4.99,'Available'),
('Cheese Pizza','Pizza','Food','Large',9.99,'Available'),
('Veg Pizza','Pizza','Food','Medium',8.99,'Available'),
('French Fries','Snacks','Food','Regular',3.50,'Available'),
('Chicken Wings','Starter','Food','Regular',6.50,'Available'),
('Cold Coffee','Beverages','Drinks','Large',3.50,'Available'),
('Coke','Soft Drink','Drinks','500ml',2.00,'Available'),
('Orange Juice','Juice','Drinks','300ml',2.50,'Available'),
('Ice Cream','Dessert','Food','Regular',4.00,'Available');

-- ===========================================
-- ORDERS TABLE
-- ===========================================

CREATE TABLE orders (

    id INT AUTO_INCREMENT PRIMARY KEY,

    date DATE,

    item VARCHAR(100),

    category VARCHAR(100),

    size VARCHAR(50),

    qty INT,

    price DECIMAL(10,2),

    total DECIMAL(10,2),

    status VARCHAR(50),

    payment VARCHAR(50)

);

INSERT INTO orders
(date,item,category,size,qty,price,total,status,payment)
VALUES

('2025-10-01','Chicken Burger','Burger','Regular',2,5.99,11.98,'Completed','Paid'),

('2025-10-01','Veg Pizza','Pizza','Medium',1,8.99,8.99,'Completed','Paid'),

('2025-10-02','French Fries','Snacks','Regular',3,3.50,10.50,'Completed','Paid'),

('2025-10-03','Cold Coffee','Drinks','Large',2,3.50,7.00,'Pending','Pending'),

('2025-10-04','Chicken Wings','Starter','Regular',1,6.50,6.50,'Completed','Paid');

-- ===========================================
-- PAYMENTS TABLE
-- ===========================================

CREATE TABLE payments (

    id INT AUTO_INCREMENT PRIMARY KEY,

    orderId INT,

    date DATE,

    type VARCHAR(50),

    due DECIMAL(10,2),

    discount DECIMAL(10,2),

    tips DECIMAL(10,2),

    paid DECIMAL(10,2),

    status VARCHAR(50),

    FOREIGN KEY(orderId)
    REFERENCES orders(id)
    ON DELETE CASCADE

);

INSERT INTO payments
(orderId,date,type,due,discount,tips,paid,status)
VALUES

(1,'2025-10-01','Card',11.98,0,1,12.98,'Completed'),

(2,'2025-10-01','Cash',8.99,0,0,8.99,'Completed'),

(3,'2025-10-02','Card',10.50,0,2,12.50,'Completed'),

(4,'2025-10-03','Cash',7.00,0,0,0,'Pending'),

(5,'2025-10-04','Card',6.50,0,1,7.50,'Completed');

-- ===========================================
-- CHECK DATA
-- ===========================================

SELECT * FROM users;
SELECT * FROM menu;
SELECT * FROM orders;
SELECT * FROM payments;