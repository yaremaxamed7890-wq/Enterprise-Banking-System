# Database Data Dictionary

This document details the database schema normalized to 3NF for the Enterprise Banking Management System.

---

## 1. Branches Table
Represents physical banking center locations.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `branch_id` | NUMBER | NO | YES | | Unique Branch ID. |
| `branch_name` | VARCHAR2(100) | NO | | | Name of the branch location. |
| `address` | VARCHAR2(255) | NO | | | Full physical address. |

---

## 2. Roles Table
Determines system roles (Administrator, Manager, Employee, etc.).

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `role_id` | NUMBER | NO | YES | | Unique Role ID. |
| `role_name` | VARCHAR2(50) | NO | | | Unique role name identifier. |

---

## 3. Permissions Table
Granular system capability flags.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `permission_id` | NUMBER | NO | YES | | Unique Permission ID. |
| `permission_name` | VARCHAR2(100) | NO | | | System capability constant string. |

---

## 4. Role_Permissions Table
Maps system roles to specific capabilities.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `role_id` | NUMBER | NO | PARTIAL | Roles(role_id) | The linked Role ID. |
| `permission_id` | NUMBER | NO | PARTIAL | Permissions(permission_id) | The linked Permission ID. |

---

## 5. Users Table
Saves operator login credentials.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `user_id` | NUMBER | NO | YES | | Unique User login ID. |
| `role_id` | NUMBER | YES | | Roles(role_id) | Role ID determining permissions. |
| `username` | VARCHAR2(50) | NO | | | Unique username. |
| `password_hash` | VARCHAR2(255) | NO | | | Bcrypt password hash. |
| `status` | VARCHAR2(20) | NO | | | Status: 'ACTIVE', 'INACTIVE', 'SUSPENDED'. |

---

## 6. Employees Table
Saves employee details linked to users.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `employee_id` | NUMBER | NO | YES | | Unique Employee ID. |
| `branch_id` | NUMBER | YES | | Branches(branch_id) | Physical branch assignment. |
| `user_id` | NUMBER | YES | | Users(user_id) | Linked user login. |
| `name` | VARCHAR2(100) | NO | | | Employee's full name. |
| `position` | VARCHAR2(100) | NO | | | Position designation. |

---

## 7. Customers Table
Details banking client accounts.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `customer_id` | NUMBER | NO | YES | | Unique Customer ID. |
| `full_name` | VARCHAR2(100) | NO | | | Customer's full name. |
| `email` | VARCHAR2(100) | NO | | | Unique email address. |
| `phone` | VARCHAR2(20) | YES | | | Mobile/Phone number. |
| `address` | VARCHAR2(255) | YES | | | Home physical address. |
| `date_of_birth` | DATE | NO | | | Birth date (minimum 18 years). |
| `status` | VARCHAR2(20) | NO | | | Status: 'ACTIVE', 'SUSPENDED'. |
| `created_at` | TIMESTAMP | NO | | | Registration timestamp. |

---

## 8. Accounts Table
Details banking balance products.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `account_id` | NUMBER | NO | YES | | Unique Account ID. |
| `customer_id` | NUMBER | NO | | Customers(customer_id) | Owner customer. |
| `account_number` | VARCHAR2(20) | NO | | | Unique 10-digit number. |
| `account_type` | VARCHAR2(20) | NO | | | Type: 'SAVINGS', 'CHECKING'. |
| `balance` | NUMBER(15,2) | NO | | | Current balance. |
| `status` | VARCHAR2(20) | NO | | | Status: 'ACTIVE', 'CLOSED'. |
| `opened_date` | TIMESTAMP | NO | | | Account open timestamp. |
| `overdraft_limit` | NUMBER(15,2) | NO | | | Approved overdraft buffer (Checking only). |

---

## 9. Transactions Table
History ledger of account actions.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `transaction_id` | NUMBER | NO | YES | | Unique transaction ID. |
| `account_id` | NUMBER | NO | | Accounts(account_id) | Owner source account. |
| `receiver_account`| VARCHAR2(20)| YES | | | Target account number (Transfers only). |
| `transaction_type`| VARCHAR2(20)| NO | | | Type: 'DEPOSIT', 'WITHDRAWAL', 'TRANSFER'. |
| `amount` | NUMBER(15,2) | NO | | | Posted transaction amount. |
| `reference` | VARCHAR2(50) | NO | | | Unique audit reference code. |
| `description` | VARCHAR2(255) | YES | | | Custom transaction memo. |
| `transaction_date`| TIMESTAMP | NO | | | Posting timestamp. |

---

## 10. Loans Table
Outstanding borrowing products details.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `loan_id` | NUMBER | NO | YES | | Unique Loan ID. |
| `customer_id` | NUMBER | NO | | Customers(customer_id) | Borrower customer. |
| `loan_type` | VARCHAR2(20) | NO | | | Type: 'PERSONAL', 'HOME', 'AUTO'. |
| `amount` | NUMBER(15,2) | NO | | | Principal amount. |
| `interest_rate` | NUMBER(5,2) | NO | | | Annual interest rate (%). |
| `remaining_balance`| NUMBER(15,2)| NO | | | Outstanding debt. |
| `loan_date` | DATE | NO | | | Disbursement date. |
| `due_date` | DATE | NO | | | Fully settled target date. |
| `status` | VARCHAR2(20) | NO | | | Status: 'PENDING', 'APPROVED', 'REJECTED', 'PAID'. |

---

## 11. Payments Table
Outstanding loan payments ledger.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `payment_id` | NUMBER | NO | YES | | Unique Payment ID. |
| `loan_id` | NUMBER | NO | | Loans(loan_id) | Target Loan ID. |
| `amount` | NUMBER(15,2) | NO | | | Installment amount. |
| `payment_method` | VARCHAR2(50) | NO | | | Method: 'ACCOUNT_DEBIT', 'CASH'. |
| `payment_date` | TIMESTAMP | NO | | | Posting date. |
| `reference` | VARCHAR2(50) | NO | | | Unique payment reference code. |

---

## 12. Beneficiaries Table
Linked transfer contacts for customers.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `beneficiary_id` | NUMBER | NO | YES | | Unique Beneficiary ID. |
| `customer_id` | NUMBER | NO | | Customers(customer_id) | Owner customer. |
| `beneficiary_name`| VARCHAR2(100)| NO | | | Target contact name. |
| `account_number` | VARCHAR2(20) | NO | | | Target bank account number. |
| `bank_name` | VARCHAR2(100) | NO | | | Target bank name. |
| `relationship` | VARCHAR2(50) | YES | | | Relationship tag. |

---

## 13. Audit_Log Table
Automated tracking trail.

| Column | Type | Nullable | Primary Key | References | Description |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `audit_id` | NUMBER | NO | YES | | Unique Audit ID. |
| `user_id` | NUMBER | YES | | Users(user_id) | Action operator. |
| `action` | VARCHAR2(100) | NO | | | Action: 'INSERT', 'UPDATE', 'DELETE', etc. |
| `table_name` | VARCHAR2(50) | NO | | | Name of updated table. |
| `old_value` | VARCHAR2(4000)| YES | | | Value details before action. |
| `new_value` | VARCHAR2(4000)| YES | | | Value details after action. |
| `ip_address` | VARCHAR2(50) | YES | | | Client IP address. |
| `created_at` | TIMESTAMP | NO | | | Event timestamp. |
