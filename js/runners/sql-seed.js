// The practice database every SQL example starts from. Fresh for every run, so experiments never break it.
export const TABLES = {
  students: 'id, name, city, age, course, marks',
  courses: 'id, title, fee, duration_weeks',
  enrollments: 'student_id, course_id, enrolled_on',
  employees: 'id, name, department, salary, city, joined_on, manager_id',
  products: 'id, name, category, price, stock',
  customers: 'id, name, city, joined_on',
  orders: 'id, customer_id, product_id, quantity, order_date',
  departments: 'id, name, budget, location',
  exam_scores: 'student_id, subject, score',
  sales: 'id, region, rep, product, amount, sale_date',
  payments: 'id, order_id, amount, method, paid_on',
  logins: 'user_id, login_date',
  weather: 'id, city, record_date, temperature',
  transactions: 'id, account, txn_type, amount, txn_date',
  contacts: 'id, full_name, email, phone',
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
CREATE TABLE departments (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE, budget INTEGER, location TEXT);
INSERT INTO departments VALUES
 (1,'Engineering',5000000,'Bengaluru'),(2,'Sales',1500000,'Mumbai'),(3,'HR',800000,'Chennai'),(4,'Marketing',1200000,'Mumbai'),
 (5,'Support',600000,'Patna'),(6,'Finance',900000,'Delhi'),(7,'Legal',400000,'Delhi');

CREATE TABLE exam_scores (student_id INTEGER REFERENCES students(id), subject TEXT, score INTEGER);
INSERT INTO exam_scores VALUES
 (1,'Maths',92),(1,'Physics',85),(1,'English',78),(2,'Maths',88),(2,'Physics',91),(2,'English',95),
 (3,'Maths',75),(3,'Physics',68),(3,'English',82),(4,'Maths',99),(4,'Physics',94),(4,'English',88),
 (5,'Maths',55),(5,'Physics',61),(5,'English',70),(6,'Maths',88),(6,'Physics',79),(6,'English',91),
 (7,'Maths',47),(7,'Physics',52),(8,'Maths',81),(8,'Physics',74),(8,'English',85),
 (9,'Maths',92),(9,'Physics',88),(9,'English',76),(11,'Maths',66),(11,'English',72),
 (12,'Maths',95),(12,'Physics',91),(12,'English',89);

CREATE TABLE sales (id INTEGER PRIMARY KEY, region TEXT, rep TEXT, product TEXT, amount INTEGER, sale_date TEXT);
INSERT INTO sales VALUES
 (1,'North','Ravi','Laptop',52000,'2026-01-05'),(2,'South','Meena','Phone',18000,'2026-01-07'),(3,'East','Arjun','Tablet',25000,'2026-01-12'),
 (4,'West','Sara','Laptop',61000,'2026-01-20'),(5,'North','Ravi','Phone',15000,'2026-01-28'),(6,'South','Meena','Laptop',55000,'2026-02-03'),
 (7,'North','Kiran','Tablet',22000,'2026-02-09'),(8,'East','Arjun','Phone',17500,'2026-02-14'),(9,'West','Sara','Phone',19000,'2026-02-21'),
 (10,'South','Deepa','Tablet',24000,'2026-02-27'),(11,'North','Ravi','Laptop',58000,'2026-03-04'),(12,'East','Arjun','Laptop',49000,'2026-03-10'),
 (13,'West','Sara','Tablet',26000,'2026-03-15'),(14,'South','Meena','Phone',16500,'2026-03-22'),(15,'North','Kiran','Phone',14000,'2026-03-29'),
 (16,'East','Arjun','Tablet',23500,'2026-04-02'),(17,'West','Vikas','Laptop',63000,'2026-04-08'),(18,'South','Deepa','Laptop',51000,'2026-04-15'),
 (19,'North','Ravi','Tablet',21000,'2026-04-22'),(20,'East','Arjun','Phone',18500,'2026-04-30'),(21,'West','Sara','Laptop',60000,'2026-05-06'),
 (22,'South','Meena','Tablet',27000,'2026-05-13'),(23,'North','Kiran','Laptop',54000,'2026-05-19'),(24,'West','Vikas','Phone',20000,'2026-05-27'),
 (25,'South','Deepa','Phone',17000,'2026-06-02'),(26,'East','Arjun','Laptop',50000,'2026-06-09'),(27,'North','Ravi','Phone',16000,'2026-06-16'),
 (28,'West','Sara','Tablet',28000,'2026-06-23'),(29,'South','Meena','Laptop',NULL,'2026-06-28');

CREATE TABLE payments (id INTEGER PRIMARY KEY, order_id INTEGER REFERENCES orders(id), amount INTEGER, method TEXT, paid_on TEXT);
INSERT INTO payments VALUES
 (1,1,600,'UPI','2026-01-03'),(2,2,950,'Card','2026-01-03'),(3,3,240,'UPI','2026-01-16'),(4,4,699,'Card','2026-02-01'),
 (5,5,1299,'Card','2026-02-02'),(6,6,1000,'UPI','2026-02-20'),(7,6,499,'UPI','2026-02-25'),(8,7,300,'Cash','2026-03-12'),
 (9,9,899,'UPI','2026-04-03'),(10,10,1047,'Card','2026-04-18'),(11,11,700,'UPI','2026-05-10');

CREATE TABLE logins (user_id INTEGER REFERENCES customers(id), login_date TEXT);
INSERT INTO logins VALUES
 (1,'2026-03-01'),(1,'2026-03-02'),(1,'2026-03-03'),(1,'2026-03-05'),(1,'2026-03-06'),(2,'2026-03-01'),(2,'2026-03-04'),
 (3,'2026-03-02'),(3,'2026-03-03'),(3,'2026-03-04'),(3,'2026-03-05'),(4,'2026-03-03'),
 (5,'2026-03-01'),(5,'2026-03-02'),(5,'2026-03-02'),(5,'2026-03-08');

CREATE TABLE weather (id INTEGER PRIMARY KEY, city TEXT, record_date TEXT, temperature INTEGER);
INSERT INTO weather VALUES
 (1,'Delhi','2026-03-01',24),(2,'Delhi','2026-03-02',27),(3,'Delhi','2026-03-03',26),(4,'Delhi','2026-03-04',29),
 (5,'Delhi','2026-03-05',31),(6,'Delhi','2026-03-06',30),(7,'Delhi','2026-03-07',33),
 (8,'Mumbai','2026-03-01',30),(9,'Mumbai','2026-03-02',31),(10,'Mumbai','2026-03-03',31),(11,'Mumbai','2026-03-04',29),
 (12,'Mumbai','2026-03-05',32),(13,'Mumbai','2026-03-06',33),(14,'Mumbai','2026-03-07',32);

CREATE TABLE transactions (id INTEGER PRIMARY KEY, account TEXT, txn_type TEXT, amount INTEGER, txn_date TEXT);
INSERT INTO transactions VALUES
 (1,'A101','deposit',5000,'2026-01-02'),(2,'A101','withdrawal',1200,'2026-01-05'),(3,'A102','deposit',8000,'2026-01-03'),
 (4,'A101','deposit',2500,'2026-01-10'),(5,'A102','withdrawal',3000,'2026-01-12'),(6,'A103','deposit',1500,'2026-01-15'),
 (7,'A102','withdrawal',6000,'2026-01-20'),(8,'A103','withdrawal',500,'2026-01-22'),(9,'A101','withdrawal',4000,'2026-01-25'),
 (10,'A103','deposit',2000,'2026-01-28'),(11,'A102','deposit',1500,'2026-02-01');

CREATE TABLE contacts (id INTEGER PRIMARY KEY, full_name TEXT, email TEXT, phone TEXT);
INSERT INTO contacts VALUES
 (1,'  ravi KUMAR ','Ravi.Kumar@Gmail.com','98765 43210'),(2,'sunita devi','sunita@yahoo.in','+91-9123456780'),
 (3,'IMRAN ALI',NULL,'9988776655'),(4,'Lakshmi  Pillai','lakshmi.p@outlook.com ','(080) 2345-6789'),
 (5,'gurpreet kaur','GURPREET@GMAIL.COM',NULL),(6,'Nikhil Bose','nikhil@gmail','9000000001'),
 (7,'ravi kumar','ravi.kumar@gmail.com','9876543210');
`;
