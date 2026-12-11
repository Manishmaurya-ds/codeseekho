// The practice database every SQL example starts from. Fresh for every run, so experiments never break it.
export const TABLES = {
  students: 'id, name, city, age, course, marks',
  courses: 'id, title, fee, duration_weeks',
  enrollments: 'student_id, course_id, enrolled_on',
  employees: 'id, name, department, salary, city, joined_on, manager_id',
  products: 'id, name, category, price, stock',
  customers: 'id, name, city, joined_on',
  orders: 'id, customer_id, product_id, quantity, order_date',
};

export const SEED = `
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, age INTEGER, course TEXT, marks INTEGER);
INSERT INTO students VALUES
 (1,'Aarav Sharma','Delhi',19,'Data Science',88),
 (2,'Diya Patel','Ahmedabad',20,'Web Development',92),
 (3,'Rohan Verma','Lucknow',21,'Data Science',76),
 (4,'Ananya Iyer','Chennai',19,'Machine Learning',95),
 (5,'Kabir Singh','Amritsar',22,'Web Development',64),
 (6,'Meera Nair','Kochi',20,'Data Science',81),
 (7,'Arjun Reddy','Hyderabad',23,'Machine Learning',58),
 (8,'Saanvi Gupta','Delhi',18,'Web Development',73),
 (9,'Vihaan Joshi','Pune',21,'Cyber Security',89),
 (10,'Ishita Das','Kolkata',19,'Data Science',NULL),
 (11,'Aditya Kumar','Patna',22,'Cyber Security',67),
 (12,'Priya Maurya','Varanasi',20,'Machine Learning',91);

CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT NOT NULL, fee INTEGER, duration_weeks INTEGER);
INSERT INTO courses VALUES
 (1,'Python Basics',0,6),(2,'SQL for Analysts',1499,4),(3,'Web Development',2999,12),
 (4,'Machine Learning',4999,16),(5,'Cyber Security',3999,10);

CREATE TABLE enrollments (student_id INTEGER REFERENCES students(id), course_id INTEGER REFERENCES courses(id), enrolled_on TEXT);
INSERT INTO enrollments VALUES
 (1,1,'2026-01-05'),(1,2,'2026-02-10'),(2,3,'2026-01-12'),(3,1,'2026-01-20'),(4,4,'2026-03-01'),
 (4,1,'2026-01-03'),(5,3,'2026-02-14'),(6,2,'2026-03-08'),(7,4,'2026-03-15'),(8,3,'2026-04-01'),
 (9,5,'2026-04-11'),(11,5,'2026-05-02'),(12,4,'2026-05-20'),(12,1,'2026-01-25');

CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT NOT NULL, department TEXT, salary INTEGER, city TEXT, joined_on TEXT, manager_id INTEGER);
INSERT INTO employees VALUES
 (1,'Neha Kapoor','Engineering',185000,'Bengaluru','2018-06-01',NULL),
 (2,'Rahul Mehta','Engineering',120000,'Bengaluru','2020-02-15',1),
 (3,'Sneha Kulkarni','Engineering',98000,'Pune','2022-07-11',1),
 (4,'Vikram Rao','Sales',90000,'Mumbai','2019-09-23',NULL),
 (5,'Pooja Mishra','Sales',62000,'Mumbai','2023-01-09',4),
 (6,'Amit Chauhan','Sales',58000,'Delhi','2024-03-18',4),
 (7,'Kavya Menon','HR',75000,'Chennai','2021-05-30',NULL),
 (8,'Siddharth Jain','HR',52000,'Delhi','2024-08-01',7),
 (9,'Farah Khan','Marketing',88000,'Mumbai','2020-11-12',NULL),
 (10,'Harsh Pandey','Marketing',61000,'Lucknow','2023-06-19',9),
 (11,'Tanvi Shah','Engineering',132000,'Hyderabad','2019-12-02',1),
 (12,'Manoj Yadav','Support',45000,'Patna','2025-02-10',NULL);

CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT, price INTEGER, stock INTEGER);
INSERT INTO products VALUES
 (1,'Notebook (200 pages)','Stationery',60,500),(2,'Gel pen pack','Stationery',120,300),
 (3,'Scientific calculator','Electronics',950,40),(4,'Wireless mouse','Electronics',699,75),
 (5,'Laptop stand','Accessories',1299,20),(6,'USB-C cable','Electronics',299,0),
 (7,'Backpack','Accessories',1499,35),(8,'Desk lamp','Electronics',899,15),
 (9,'Geometry box','Stationery',150,120),(10,'Water bottle','Accessories',349,60);

CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT NOT NULL, city TEXT, joined_on TEXT);
INSERT INTO customers VALUES
 (1,'Ravi Kumar','Delhi','2025-01-14'),(2,'Sunita Devi','Patna','2025-03-02'),(3,'Imran Ali','Hyderabad','2025-04-21'),
 (4,'Lakshmi Pillai','Kochi','2025-06-30'),(5,'Gurpreet Kaur','Chandigarh','2025-08-17'),(6,'Nikhil Bose','Kolkata','2025-10-05');

CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER REFERENCES customers(id), product_id INTEGER REFERENCES products(id), quantity INTEGER, order_date TEXT);
INSERT INTO orders VALUES
 (1,1,1,10,'2026-01-03'),(2,1,3,1,'2026-01-03'),(3,2,2,2,'2026-01-15'),(4,3,4,1,'2026-02-01'),
 (5,3,5,1,'2026-02-01'),(6,4,7,1,'2026-02-20'),(7,5,1,5,'2026-03-11'),(8,5,9,2,'2026-03-11'),
 (9,1,8,1,'2026-04-02'),(10,2,10,3,'2026-04-18'),(11,6,4,2,'2026-05-09'),(12,4,2,1,'2026-05-23');
`;
