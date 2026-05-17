CREATE TABLE products(
id SERIAL PRIMARY KEY,
name TEXT,
barcode TEXT,
buy_price NUMERIC,
sell_price NUMERIC,
stock INT
);

CREATE TABLE sales(
id SERIAL PRIMARY KEY,
product_id INT,
quantity INT,
total NUMERIC,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE employees(
id SERIAL PRIMARY KEY,
name TEXT,
position TEXT
);

CREATE TABLE attendance(
id SERIAL PRIMARY KEY,
employee_id INT,
check_in TIMESTAMP,
check_out TIMESTAMP
);

CREATE TABLE cameras(
id SERIAL PRIMARY KEY,
name TEXT,
stream_url TEXT
);