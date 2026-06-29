-- 02_tables.sql
-- Create all database tables for the React + Express Banking System

DECLARE
   PROCEDURE drop_table(p_table_name VARCHAR2) IS
   BEGIN
      EXECUTE IMMEDIATE 'DROP TABLE ' || p_table_name || ' CASCADE CONSTRAINTS';
   EXCEPTION
      WHEN OTHERS THEN
         IF SQLCODE != -942 THEN
            RAISE;
         END IF;
   END;
BEGIN
   drop_table('Audit_Log');
   drop_table('Payments');
   drop_table('Loans');
   drop_table('Transactions');
   drop_table('Beneficiaries');
   drop_table('Accounts');
   drop_table('Customers');
   drop_table('Employees');
   drop_table('Users');
   drop_table('Role_Permissions');
   drop_table('Permissions');
   drop_table('Roles');
   drop_table('Branches');
END;
/

-- 1. Branches Table
CREATE TABLE Branches (
    branch_id NUMBER NOT NULL,
    branch_name VARCHAR2(100) NOT NULL,
    address VARCHAR2(255) NOT NULL
);

-- 2. Roles Table
CREATE TABLE Roles (
    role_id NUMBER NOT NULL,
    role_name VARCHAR2(50) NOT NULL
);

-- 3. Permissions Table
CREATE TABLE Permissions (
    permission_id NUMBER NOT NULL,
    permission_name VARCHAR2(100) NOT NULL
);

-- 4. Role_Permissions Table
CREATE TABLE Role_Permissions (
    role_id NUMBER NOT NULL,
    permission_id NUMBER NOT NULL
);

-- 5. Users Table
CREATE TABLE Users (
    user_id NUMBER NOT NULL,
    role_id NUMBER,
    username VARCHAR2(50) NOT NULL,
    password_hash VARCHAR2(255) NOT NULL,
    status VARCHAR2(20) DEFAULT 'ACTIVE' NOT NULL
);

-- 6. Employees Table
CREATE TABLE Employees (
    employee_id NUMBER NOT NULL,
    branch_id NUMBER,
    user_id NUMBER,
    name VARCHAR2(100) NOT NULL,
    position VARCHAR2(100) NOT NULL
);

-- 7. Customers Table
CREATE TABLE Customers (
    customer_id NUMBER NOT NULL,
    full_name VARCHAR2(100) NOT NULL,
    email VARCHAR2(100) NOT NULL,
    phone VARCHAR2(20),
    address VARCHAR2(255),
    date_of_birth DATE NOT NULL,
    status VARCHAR2(20) DEFAULT 'ACTIVE' NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 8. Accounts Table
CREATE TABLE Accounts (
    account_id NUMBER NOT NULL,
    customer_id NUMBER NOT NULL,
    account_number VARCHAR2(20) NOT NULL,
    account_type VARCHAR2(20) NOT NULL,
    balance NUMBER(15,2) DEFAULT 0.00 NOT NULL,
    status VARCHAR2(20) DEFAULT 'ACTIVE' NOT NULL,
    opened_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    overdraft_limit NUMBER(15,2) DEFAULT 0.00 NOT NULL
);

-- 9. Transactions Table
CREATE TABLE Transactions (
    transaction_id NUMBER NOT NULL,
    account_id NUMBER NOT NULL,
    receiver_account VARCHAR2(20),
    transaction_type VARCHAR2(20) NOT NULL,
    amount NUMBER(15,2) NOT NULL,
    reference VARCHAR2(50) NOT NULL,
    description VARCHAR2(255),
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

-- 10. Loans Table
CREATE TABLE Loans (
    loan_id NUMBER NOT NULL,
    customer_id NUMBER NOT NULL,
    loan_type VARCHAR2(20) NOT NULL,
    amount NUMBER(15,2) NOT NULL,
    interest_rate NUMBER(5,2) NOT NULL,
    remaining_balance NUMBER(15,2) NOT NULL,
    loan_date DATE DEFAULT SYSDATE NOT NULL,
    due_date DATE NOT NULL,
    status VARCHAR2(20) DEFAULT 'PENDING' NOT NULL
);

-- 11. Payments Table
CREATE TABLE Payments (
    payment_id NUMBER NOT NULL,
    loan_id NUMBER NOT NULL,
    amount NUMBER(15,2) NOT NULL,
    payment_method VARCHAR2(50) DEFAULT 'ACCOUNT_DEBIT' NOT NULL,
    payment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL,
    reference VARCHAR2(50) NOT NULL
);

-- 12. Beneficiaries Table
CREATE TABLE Beneficiaries (
    beneficiary_id NUMBER NOT NULL,
    customer_id NUMBER NOT NULL,
    beneficiary_name VARCHAR2(100) NOT NULL,
    account_number VARCHAR2(20) NOT NULL,
    bank_name VARCHAR2(100) NOT NULL,
    relationship VARCHAR2(50)
);

-- 13. Audit_Log Table
CREATE TABLE Audit_Log (
    audit_id NUMBER NOT NULL,
    user_id NUMBER,
    action VARCHAR2(100) NOT NULL,
    table_name VARCHAR2(50) NOT NULL,
    old_value VARCHAR2(4000),
    new_value VARCHAR2(4000),
    ip_address VARCHAR2(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP NOT NULL
);

PROMPT Tables registered successfully.
