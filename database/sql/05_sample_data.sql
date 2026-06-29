-- 05_sample_data.sql
-- Seed the React banking system schema with at least 20 realistic records per table

DELETE FROM Audit_Log;
DELETE FROM Payments;
DELETE FROM Loans;
DELETE FROM Transactions;
DELETE FROM Beneficiaries;
DELETE FROM Accounts;
DELETE FROM Customers;
DELETE FROM Employees;
DELETE FROM Users;
DELETE FROM Role_Permissions;
DELETE FROM Permissions;
DELETE FROM Roles;
DELETE FROM Branches;

ALTER SEQUENCE seq_branches RESTART WITH 1;
ALTER SEQUENCE seq_roles RESTART WITH 1;
ALTER SEQUENCE seq_permissions RESTART WITH 1;
ALTER SEQUENCE seq_users RESTART WITH 1;
ALTER SEQUENCE seq_employees RESTART WITH 1;
ALTER SEQUENCE seq_customers RESTART WITH 1;
ALTER SEQUENCE seq_accounts RESTART WITH 1000000001;
ALTER SEQUENCE seq_transactions RESTART WITH 1;
ALTER SEQUENCE seq_loans RESTART WITH 1;
ALTER SEQUENCE seq_payments RESTART WITH 1;
ALTER SEQUENCE seq_beneficiaries RESTART WITH 1;
ALTER SEQUENCE seq_audit_log RESTART WITH 1;

-- 1. Branches (20 records)
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Main Manhattan Branch', '120 Broadway, New York, NY 10271');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Los Angeles Branch', '444 S Flower St, Los Angeles, CA 90071');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Chicago Loop Branch', '111 W Monroe St, Chicago, IL 60603');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Houston Downtown Branch', '1000 Main St, Houston, TX 77002');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Phoenix Branch', '201 E Washington St, Phoenix, AZ 85004');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Philadelphia Center Branch', '1735 Market St, Philadelphia, PA 19103');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'San Antonio Branch', '300 Convent St, San Antonio, TX 78205');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'San Diego Branch', '401 B St, San Diego, CA 92101');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Dallas City Branch', '1717 Main St, Dallas, TX 75201');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'San Jose Tech Branch', '121 Almaden Blvd, San Jose, CA 95113');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Austin Capital Branch', '111 Congress Ave, Austin, TX 78701');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Jacksonville North Branch', '50 N Laura St, Jacksonville, FL 32202');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'San Francisco Bay Branch', '101 Montgomery St, San Francisco, CA 94104');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Columbus Plaza Branch', '100 E Broad St, Columbus, OH 43215');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Indianapolis Branch', '111 Monument Circle, Indianapolis, IN 46204');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Seattle Sound Branch', '1201 Third Ave, Seattle, WA 98101');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Denver Mile Branch', '1700 Lincoln St, Denver, CO 80203');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Washington Federal Branch', '1775 Pennsylvania Ave NW, Washington, DC 20006');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'Boston Financial Branch', '100 Federal St, Boston, MA 02110');
INSERT INTO Branches (branch_id, branch_name, address) VALUES (seq_branches.NEXTVAL, 'El Paso Gateway Branch', '201 E Main Dr, El Paso, TX 79901');

-- 2. Roles (20 records)
INSERT INTO Roles (role_id, role_name) VALUES (1, 'ADMINISTRATOR');
INSERT INTO Roles (role_id, role_name) VALUES (2, 'MANAGER');
INSERT INTO Roles (role_id, role_name) VALUES (3, 'EMPLOYEE');
INSERT INTO Roles (role_id, role_name) VALUES (4, 'TELLER');
INSERT INTO Roles (role_id, role_name) VALUES (5, 'CREDIT_ANALYST');
INSERT INTO Roles (role_id, role_name) VALUES (6, 'LOAN_OFFICER');
INSERT INTO Roles (role_id, role_name) VALUES (7, 'COMPLIANCE_OFFICER');
INSERT INTO Roles (role_id, role_name) VALUES (8, 'RISK_MANAGER');
INSERT INTO Roles (role_id, role_name) VALUES (9, 'AUDITOR');
INSERT INTO Roles (role_id, role_name) VALUES (10, 'CUSTOMER_SUPPORT');
INSERT INTO Roles (role_id, role_name) VALUES (11, 'OPERATIONS_SPECIALIST');
INSERT INTO Roles (role_id, role_name) VALUES (12, 'SECURITY_ADMINISTRATOR');
INSERT INTO Roles (role_id, role_name) VALUES (13, 'DATABASE_ADMINISTRATOR');
INSERT INTO Roles (role_id, role_name) VALUES (14, 'SYSTEM_ANALYST');
INSERT INTO Roles (role_id, role_name) VALUES (15, 'BRANCH_SUPERVISOR');
INSERT INTO Roles (role_id, role_name) VALUES (16, 'ASSISTANT_MANAGER');
INSERT INTO Roles (role_id, role_name) VALUES (17, 'CUSTOMER_RELATIONS_OFFICER');
INSERT INTO Roles (role_id, role_name) VALUES (18, 'WEALTH_MANAGER');
INSERT INTO Roles (role_id, role_name) VALUES (19, 'INVESTMENT_ANALYST');
INSERT INTO Roles (role_id, role_name) VALUES (20, 'TREASURY_ANALYST');

-- Adjust Roles sequence to avoid PK duplicate constraint issues
ALTER SEQUENCE seq_roles RESTART WITH 21;

-- 3. Permissions (20 records)
INSERT INTO Permissions (permission_id, permission_name) VALUES (1, 'CREATE_CUSTOMER');
INSERT INTO Permissions (permission_id, permission_name) VALUES (2, 'VIEW_CUSTOMER');
INSERT INTO Permissions (permission_id, permission_name) VALUES (3, 'UPDATE_CUSTOMER');
INSERT INTO Permissions (permission_id, permission_name) VALUES (4, 'DELETE_CUSTOMER');
INSERT INTO Permissions (permission_id, permission_name) VALUES (5, 'OPEN_ACCOUNT');
INSERT INTO Permissions (permission_id, permission_name) VALUES (6, 'CLOSE_ACCOUNT');
INSERT INTO Permissions (permission_id, permission_name) VALUES (7, 'VIEW_ACCOUNT');
INSERT INTO Permissions (permission_id, permission_name) VALUES (8, 'DEPOSIT_FUNDS');
INSERT INTO Permissions (permission_id, permission_name) VALUES (9, 'WITHDRAW_FUNDS');
INSERT INTO Permissions (permission_id, permission_name) VALUES (10, 'TRANSFER_FUNDS');
INSERT INTO Permissions (permission_id, permission_name) VALUES (11, 'APPLY_LOAN');
INSERT INTO Permissions (permission_id, permission_name) VALUES (12, 'APPROVE_LOAN');
INSERT INTO Permissions (permission_id, permission_name) VALUES (13, 'VIEW_LOAN');
INSERT INTO Permissions (permission_id, permission_name) VALUES (14, 'PAY_LOAN');
INSERT INTO Permissions (permission_id, permission_name) VALUES (15, 'VIEW_AUDIT');
INSERT INTO Permissions (permission_id, permission_name) VALUES (16, 'VIEW_REPORTS');
INSERT INTO Permissions (permission_id, permission_name) VALUES (17, 'MANAGE_USERS');
INSERT INTO Permissions (permission_id, permission_name) VALUES (18, 'MANAGE_SYSTEM');
INSERT INTO Permissions (permission_id, permission_name) VALUES (19, 'VIEW_BENEFICIARY');
INSERT INTO Permissions (permission_id, permission_name) VALUES (20, 'MANAGE_BENEFICIARY');

ALTER SEQUENCE seq_permissions RESTART WITH 21;

-- 4. Role_Permissions (20+ records mapping Permissions 1..20 to Roles 1..3)
-- Admin permissions (All)
INSERT INTO Role_Permissions (role_id, permission_id) SELECT 1, permission_id FROM Permissions;
-- Manager permissions
INSERT INTO Role_Permissions (role_id, permission_id) SELECT 2, permission_id FROM Permissions WHERE permission_id IN (1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16, 19, 20);
-- Employee permissions
INSERT INTO Role_Permissions (role_id, permission_id) SELECT 3, permission_id FROM Permissions WHERE permission_id IN (1, 2, 3, 5, 7, 8, 9, 10, 11, 13, 14, 19, 20);

-- 5. Users (20 records. Bcrypt Hash of 'password123' is '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm')
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 1, 'admin', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 2, 'manager', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 3, 'teller', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 4, 'jdoe', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 5, 'credit_analyst1', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 6, 'loan_officer1', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 7, 'compliance1', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 8, 'risk_mgr1', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 9, 'auditor1', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 10, 'support1', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 3, 'teller2', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 3, 'teller3', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 3, 'teller4', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 3, 'teller5', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 10, 'support2', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 2, 'manager2', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 2, 'manager3', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 2, 'manager4', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 8, 'risk_mgr2', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');
INSERT INTO Users (user_id, role_id, username, password_hash, status) VALUES (seq_users.NEXTVAL, 9, 'auditor2', '$2a$10$TKh8H1.PfQx37YgCzwiKb.KjNyWgaHb9cbcoQgdIVFlYg7B77UdFm', 'ACTIVE');

-- 6. Employees (20 records)
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 1, 1, 'Chief Admin', 'SYSTEM_ADMINISTRATOR');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 1, 2, 'John Manager', 'BRANCH_MANAGER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 2, 3, 'Jane Teller', 'TELLER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 3, 4, 'Jack Doe', 'TELLER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 1, 5, 'Carl Credit', 'CREDIT_ANALYST');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 1, 6, 'Lucy Loan', 'LOAN_OFFICER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 2, 7, 'Chris Compliance', 'COMPLIANCE_OFFICER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 1, 8, 'Ryan Risk', 'RISK_MANAGER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 2, 9, 'Anna Auditor', 'AUDITOR');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 3, 10, 'Steve Support', 'CUSTOMER_SUPPORT');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 4, 11, 'Ben Teller', 'TELLER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 5, 12, 'Sally Teller', 'TELLER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 6, 13, 'Danny Teller', 'TELLER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 7, 14, 'Maria Teller', 'TELLER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 8, 15, 'Sarah Support', 'CUSTOMER_SUPPORT');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 2, 16, 'David Manager', 'BRANCH_MANAGER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 3, 17, 'Emma Manager', 'BRANCH_MANAGER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 4, 18, 'Frank Manager', 'BRANCH_MANAGER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 5, 19, 'Tom Risk', 'RISK_MANAGER');
INSERT INTO Employees (employee_id, branch_id, user_id, name, position) VALUES (seq_employees.NEXTVAL, 6, 20, 'Gail Auditor', 'AUDITOR');

-- 7. Customers (20 records)
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Alice Smith', 'alice.smith@gmail.com', '555-0101', '101 Pine St, New York', TO_DATE('1990-05-14', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Bob Jones', 'bob.jones@yahoo.com', '555-0102', '202 Oak St, Los Angeles', TO_DATE('1985-11-22', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Charlie Brown', 'charlie.b@outlook.com', '555-0103', '303 Maple St, Chicago', TO_DATE('1998-02-03', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Diana Prince', 'diana.prince@amazon.com', '555-0104', '404 Amazon Way, Seattle', TO_DATE('1980-08-18', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Ethan Hunt', 'ethan.hunt@imf.gov', '555-0105', '505 Spy Ln, Washington', TO_DATE('1975-07-03', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Fiona Gallagher', 'fiona.g@gallagher.net', '555-0106', '606 Southside St, Chicago', TO_DATE('1992-09-12', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'George Clark', 'george.clark@intel.com', '555-0107', '707 Silicon Ave, San Jose', TO_DATE('1988-12-30', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Hannah Abbott', 'hannah.a@hogwarts.edu', '555-0108', '808 Magic Rd, Boston', TO_DATE('1995-10-15', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Ian Malcolm', 'ian.m@jurassic.org', '555-0109', '909 Chaos St, Austin', TO_DATE('1965-04-20', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Julia Roberts', 'julia.r@hollywood.com', '555-0110', '110 Pretty St, Los Angeles', TO_DATE('1978-06-28', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Kevin Bacon', 'kevin.b@degrees.net', '555-0111', '111 Footloose Dr, Philadelphia', TO_DATE('1983-03-09', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Laura Croft', 'laura.croft@tomb.org', '555-0112', '122 Adventurer Rd, San Francisco', TO_DATE('1989-02-14', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Michael Scott', 'mscott@dundermifflin.com', '555-0113', '1725 Slough Ave, Scranton', TO_DATE('1972-03-15', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Nancy Drew', 'nancy.d@mysteries.com', '555-0114', '144 Detective Rd, Boston', TO_DATE('2001-05-02', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Oliver Queen', 'oliver@queen.com', '555-0115', '155 Arrow Way, Seattle', TO_DATE('1985-05-16', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Peter Parker', 'peter.parker@bugle.com', '555-0116', '20 Queens Blvd, New York', TO_DATE('1999-08-10', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Quentin Tarantino', 'quentin@pulp.com', '555-0117', '177 Movie Maker Ln, Los Angeles', TO_DATE('1963-03-27', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Rachel Green', 'rachel.g@ralphlauren.com', '555-0118', '188 Fashion Ave, New York', TO_DATE('1976-02-05', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Sam Winchester', 'sam.w@hunter.org', '555-0119', '199 bunker Way, Lebanon', TO_DATE('1983-05-02', 'YYYY-MM-DD'), 'ACTIVE');
INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status) VALUES (seq_customers.NEXTVAL, 'Tony Stark', 'tony@stark.com', '555-0120', '10880 Malibu Point, Los Angeles', TO_DATE('1970-05-29', 'YYYY-MM-DD'), 'ACTIVE');

-- 8. Accounts (20 records)
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000001, 1, '1000000001', 'CHECKING', 8500.50, 'ACTIVE', 1000.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000002, 1, '1000000002', 'SAVINGS', 25000.00, 'ACTIVE', 0.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000003, 2, '1000000003', 'CHECKING', 4500.25, 'ACTIVE', 500.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000004, 3, '1000000004', 'CHECKING', 350.00, 'ACTIVE', 100.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000005, 4, '1000000005', 'CHECKING', 125000.00, 'ACTIVE', 5000.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000006, 5, '1000000006', 'CHECKING', 80.00, 'ACTIVE', 200.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000007, 6, '1000000007', 'CHECKING', 3200.00, 'ACTIVE', 500.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000008, 7, '1000000008', 'SAVINGS', 45000.00, 'ACTIVE', 0.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000009, 8, '1000000009', 'CHECKING', 900.50, 'ACTIVE', 100.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000010, 9, '1000000010', 'CHECKING', 1200.00, 'ACTIVE', 300.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000011, 10, '1000000011', 'CHECKING', 5400.00, 'ACTIVE', 1000.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000012, 11, '1000000012', 'SAVINGS', 15000.00, 'ACTIVE', 0.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000013, 12, '1000000013', 'CHECKING', 2250.75, 'ACTIVE', 500.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000014, 13, '1000000014', 'CHECKING', 120.00, 'ACTIVE', 100.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000015, 14, '1000000015', 'CHECKING', 8500.00, 'ACTIVE', 1000.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000016, 15, '1000000016', 'CHECKING', 30000.00, 'ACTIVE', 2000.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000017, 16, '1000000017', 'SAVINGS', 6800.00, 'ACTIVE', 0.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000018, 17, '1000000018', 'CHECKING', 450.00, 'ACTIVE', 100.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000019, 18, '1000000019', 'CHECKING', 75000.00, 'ACTIVE', 4000.00);
INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit) VALUES (1000000020, 19, '1000000020', 'SAVINGS', 12400.00, 'ACTIVE', 0.00);

ALTER SEQUENCE seq_accounts RESTART WITH 1000000021;

-- 9. Transactions (20 records)
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000001, 'DEPOSIT', 5000.00, 'REF-10001', 'Initial Deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000002, 'DEPOSIT', 25000.00, 'REF-10002', 'Savings Starter');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000003, 'DEPOSIT', 4000.00, 'REF-10003', 'Atm Deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000004, 'DEPOSIT', 300.00, 'REF-10004', 'Cash In');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000005, 'DEPOSIT', 125000.00, 'REF-10005', 'Wire Transfer Inbound');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000001, 'WITHDRAWAL', 500.00, 'REF-10006', 'ATM Withdrawal');
INSERT INTO Transactions (transaction_id, account_id, receiver_account, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000001, '1000000003', 'TRANSFER', 1000.00, 'REF-10007', 'Transfer to Bob');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000003, 'DEPOSIT', 1000.00, 'REF-10007-R', 'Transfer from Alice');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000007, 'DEPOSIT', 3000.00, 'REF-10008', 'Teller Deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000008, 'DEPOSIT', 45000.00, 'REF-10009', 'Savings opening');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000011, 'DEPOSIT', 5000.00, 'REF-10010', 'Teller Cash Deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000012, 'DEPOSIT', 15000.00, 'REF-10011', 'Savings transfer');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000013, 'DEPOSIT', 2000.00, 'REF-10012', 'Initial Cash Deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000015, 'DEPOSIT', 8000.00, 'REF-10013', 'Check Deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000016, 'DEPOSIT', 30000.00, 'REF-10014', 'Wire Deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000019, 'DEPOSIT', 75000.00, 'REF-10015', 'Initial Checking deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000020, 'DEPOSIT', 12400.00, 'REF-10016', 'Cash Deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000003, 'WITHDRAWAL', 200.00, 'REF-10017', 'ATM cash out');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000005, 'WITHDRAWAL', 1000.00, 'REF-10018', 'Online Transfer Debit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000009, 'DEPOSIT', 800.00, 'REF-10019', 'Cash deposit');
INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description) VALUES (seq_transactions.NEXTVAL, 1000000010, 'DEPOSIT', 1000.00, 'REF-10020', 'Cash deposit');

-- 10. Loans (20 records)
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 1, 'PERSONAL', 5000.00, 7.50, 4500.00, SYSDATE - 30, SYSDATE + 335, 'APPROVED');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 2, 'AUTO', 15000.00, 5.99, 14000.00, SYSDATE - 60, SYSDATE + 1765, 'APPROVED');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 3, 'PERSONAL', 3000.00, 8.00, 3000.00, SYSDATE - 10, SYSDATE + 355, 'APPROVED');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 4, 'HOME', 150000.00, 4.25, 150000.00, SYSDATE, SYSDATE + 7200, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 5, 'PERSONAL', 10000.00, 7.00, 10000.00, SYSDATE - 5, SYSDATE + 725, 'APPROVED');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 6, 'PERSONAL', 2000.00, 9.00, 2000.00, SYSDATE, SYSDATE + 360, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 7, 'AUTO', 22000.00, 6.20, 22000.00, SYSDATE, SYSDATE + 1800, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 8, 'HOME', 280000.00, 3.85, 280000.00, SYSDATE - 90, SYSDATE + 10860, 'APPROVED');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 9, 'PERSONAL', 4000.00, 7.80, 4000.00, SYSDATE, SYSDATE + 730, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 10, 'PERSONAL', 5000.00, 8.50, 5000.00, SYSDATE, SYSDATE + 730, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 11, 'AUTO', 18000.00, 6.00, 18000.00, SYSDATE - 15, SYSDATE + 1810, 'APPROVED');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 12, 'PERSONAL', 1500.00, 9.50, 1500.00, SYSDATE, SYSDATE + 365, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 13, 'AUTO', 25000.00, 5.50, 25000.00, SYSDATE, SYSDATE + 1825, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 14, 'HOME', 320000.00, 4.00, 320000.00, SYSDATE - 120, SYSDATE + 10830, 'APPROVED');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 15, 'PERSONAL', 6000.00, 7.25, 6000.00, SYSDATE, SYSDATE + 730, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 16, 'AUTO', 20000.00, 6.10, 20000.00, SYSDATE, SYSDATE + 1825, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 17, 'PERSONAL', 3500.00, 8.25, 3500.00, SYSDATE, SYSDATE + 365, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 18, 'PERSONAL', 8000.00, 7.40, 8000.00, SYSDATE, SYSDATE + 730, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 19, 'HOME', 180000.00, 4.15, 180000.00, SYSDATE, SYSDATE + 7300, 'PENDING');
INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, loan_date, due_date, status) VALUES (seq_loans.NEXTVAL, 20, 'PERSONAL', 12000.00, 6.99, 12000.00, SYSDATE - 45, SYSDATE + 715, 'APPROVED');

-- 11. Payments (20 records)
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 1, 500.00, 'ACCOUNT_DEBIT', 'PAY-10001');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 2, 1000.00, 'ACCOUNT_DEBIT', 'PAY-10002');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 8, 2000.00, 'ACCOUNT_DEBIT', 'PAY-10003');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 11, 600.00, 'ACCOUNT_DEBIT', 'PAY-10004');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 14, 3000.00, 'ACCOUNT_DEBIT', 'PAY-10005');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 20, 800.00, 'ACCOUNT_DEBIT', 'PAY-10006');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 1, 100.00, 'CASH', 'PAY-10007');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 2, 200.00, 'CASH', 'PAY-10008');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 8, 500.00, 'CASH', 'PAY-10009');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 11, 200.00, 'CASH', 'PAY-10010');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 14, 1000.00, 'CASH', 'PAY-10011');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 20, 200.00, 'CASH', 'PAY-10012');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 1, 100.00, 'ACCOUNT_DEBIT', 'PAY-10013');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 2, 300.00, 'ACCOUNT_DEBIT', 'PAY-10014');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 8, 400.00, 'ACCOUNT_DEBIT', 'PAY-10015');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 11, 150.00, 'ACCOUNT_DEBIT', 'PAY-10016');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 14, 800.00, 'ACCOUNT_DEBIT', 'PAY-10017');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 20, 300.00, 'ACCOUNT_DEBIT', 'PAY-10018');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 1, 100.00, 'CASH', 'PAY-10019');
INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference) VALUES (seq_payments.NEXTVAL, 2, 200.00, 'CASH', 'PAY-10020');

-- 12. Beneficiaries (20 records)
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 1, 'Bob Jones', '1000000003', 'Enterprise Bank', 'Friend');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 2, 'Alice Smith', '1000000001', 'Enterprise Bank', 'Friend');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 3, 'David Brown', '2000012345', 'Chase Bank', 'Brother');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 4, 'Sarah Prince', '1000000001', 'Enterprise Bank', 'Mother');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 5, 'Ethan Junior', '9000122334', 'Wells Fargo', 'Son');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 6, 'Debbie Gallagher', '1000000004', 'Enterprise Bank', 'Sister');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 7, 'Martha Clark', '8000998877', 'CitiBank', 'Wife');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 8, 'Neville Abbott', '1000000001', 'Enterprise Bank', 'Husband');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 9, 'Ian Malcolm Jr', '3000554433', 'Bank of America', 'Son');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 10, 'Danny Roberts', '1000000003', 'Enterprise Bank', 'Brother');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 11, 'Chris Bacon', '4000332211', 'Chase Bank', 'Son');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 12, 'Richard Croft', '1000000005', 'Enterprise Bank', 'Father');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 13, 'Holly Flax', '1000000019', 'Enterprise Bank', 'Wife');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 14, 'Carson Drew', '5000778899', 'PNC Bank', 'Father');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 15, 'Thea Queen', '1000000003', 'Enterprise Bank', 'Sister');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 16, 'May Parker', '1000000001', 'Enterprise Bank', 'Aunt');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 17, 'L. Tarantino', '6000223344', 'HSBC', 'Cousin');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 18, 'Monica Geller', '1000000011', 'Enterprise Bank', 'Friend');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 19, 'Dean Winchester', '7000112233', 'US Bank', 'Brother');
INSERT INTO Beneficiaries (beneficiary_id, customer_id, beneficiary_name, account_number, bank_name, relationship) VALUES (seq_beneficiaries.NEXTVAL, 20, 'Howard Stark', '1000000005', 'Enterprise Bank', 'Father');

-- 13. Audit_Log (20 records)
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 1, 'USER_LOGIN', 'Users', NULL, 'User logged in', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 1, 'CREATE_USER', 'Users', NULL, 'Created user manager', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 1, 'CREATE_USER', 'Users', NULL, 'Created user teller', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 2, 'CUSTOMER_REGISTRATION', 'Customers', NULL, 'Registered customer Alice Smith', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 2, 'CUSTOMER_REGISTRATION', 'Customers', NULL, 'Registered customer Bob Jones', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'OPEN_ACCOUNT', 'Accounts', NULL, 'Opened checking account 1000000001', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'OPEN_ACCOUNT', 'Accounts', NULL, 'Opened savings account 1000000002', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'DEPOSIT', 'Transactions', NULL, 'Deposited $5000 to 1000000001', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'DEPOSIT', 'Transactions', NULL, 'Deposited $25000 to 1000000002', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 2, 'CUSTOMER_REGISTRATION', 'Customers', NULL, 'Registered customer Charlie Brown', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'OPEN_ACCOUNT', 'Accounts', NULL, 'Opened checking account 1000000003', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'DEPOSIT', 'Transactions', NULL, 'Deposited $4000 to 1000000003', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'WITHDRAWAL', 'Transactions', NULL, 'Withdrew $500 from 1000000001', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'TRANSFER', 'Transactions', NULL, 'Transferred $1000 from 1000000001 to 1000000003', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 2, 'LOAN_APPLICATION', 'Loans', NULL, 'Submitted loan request for Alice Smith', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 2, 'LOAN_APPLICATION', 'Loans', NULL, 'Submitted loan request for Bob Jones', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 2, 'LOAN_APPROVAL', 'Loans', 'PENDING', 'APPROVED loan #LN-1', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 2, 'LOAN_APPROVAL', 'Loans', 'PENDING', 'APPROVED loan #LN-2', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'LOAN_PAYMENT', 'Payments', NULL, 'Received $500 payment for loan #LN-1', '127.0.0.1');
INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address) VALUES (seq_audit_log.NEXTVAL, 3, 'LOAN_PAYMENT', 'Payments', NULL, 'Received $1000 payment for loan #LN-2', '127.0.0.1');

COMMIT;
PROMPT Database sample data seeded successfully.
