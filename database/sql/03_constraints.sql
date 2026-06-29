-- 03_constraints.sql
-- Add PK, FK, Unique, and Check constraints for the React system tables

-- 1. PRIMARY KEYS
ALTER TABLE Branches ADD CONSTRAINT pk_branches PRIMARY KEY (branch_id);
ALTER TABLE Roles ADD CONSTRAINT pk_roles PRIMARY KEY (role_id);
ALTER TABLE Permissions ADD CONSTRAINT pk_permissions PRIMARY KEY (permission_id);
ALTER TABLE Role_Permissions ADD CONSTRAINT pk_role_permissions PRIMARY KEY (role_id, permission_id);
ALTER TABLE Users ADD CONSTRAINT pk_users PRIMARY KEY (user_id);
ALTER TABLE Employees ADD CONSTRAINT pk_employees PRIMARY KEY (employee_id);
ALTER TABLE Customers ADD CONSTRAINT pk_customers PRIMARY KEY (customer_id);
ALTER TABLE Accounts ADD CONSTRAINT pk_accounts PRIMARY KEY (account_id);
ALTER TABLE Transactions ADD CONSTRAINT pk_transactions PRIMARY KEY (transaction_id);
ALTER TABLE Loans ADD CONSTRAINT pk_loans PRIMARY KEY (loan_id);
ALTER TABLE Payments ADD CONSTRAINT pk_payments PRIMARY KEY (payment_id);
ALTER TABLE Beneficiaries ADD CONSTRAINT pk_beneficiaries PRIMARY KEY (beneficiary_id);
ALTER TABLE Audit_Log ADD CONSTRAINT pk_audit_log PRIMARY KEY (audit_id);

-- 2. UNIQUE CONSTRAINTS
ALTER TABLE Roles ADD CONSTRAINT uq_role_name UNIQUE (role_name);
ALTER TABLE Permissions ADD CONSTRAINT uq_permission_name UNIQUE (permission_name);
ALTER TABLE Users ADD CONSTRAINT uq_username UNIQUE (username);
ALTER TABLE Customers ADD CONSTRAINT uq_cust_email UNIQUE (email);
ALTER TABLE Accounts ADD CONSTRAINT uq_acc_num UNIQUE (account_number);
ALTER TABLE Transactions ADD CONSTRAINT uq_tx_ref UNIQUE (reference);
ALTER TABLE Payments ADD CONSTRAINT uq_pay_ref UNIQUE (reference);

-- 3. CHECK CONSTRAINTS
ALTER TABLE Users ADD CONSTRAINT chk_user_status CHECK (status IN ('ACTIVE', 'INACTIVE', 'SUSPENDED'));
ALTER TABLE Customers ADD CONSTRAINT chk_cust_status CHECK (status IN ('ACTIVE', 'SUSPENDED'));
ALTER TABLE Accounts ADD CONSTRAINT chk_acc_type CHECK (account_type IN ('SAVINGS', 'CHECKING'));
ALTER TABLE Accounts ADD CONSTRAINT chk_acc_status CHECK (status IN ('ACTIVE', 'CLOSED'));
ALTER TABLE Accounts ADD CONSTRAINT chk_acc_balance CHECK (balance >= -overdraft_limit);
ALTER TABLE Accounts ADD CONSTRAINT chk_acc_overdraft CHECK (overdraft_limit >= 0.00);
ALTER TABLE Transactions ADD CONSTRAINT chk_tx_type CHECK (transaction_type IN ('DEPOSIT', 'WITHDRAWAL', 'TRANSFER'));
ALTER TABLE Transactions ADD CONSTRAINT chk_tx_amount CHECK (amount > 0.00);
ALTER TABLE Loans ADD CONSTRAINT chk_loan_type CHECK (loan_type IN ('PERSONAL', 'HOME', 'AUTO'));
ALTER TABLE Loans ADD CONSTRAINT chk_loan_amount CHECK (amount > 0.00);
ALTER TABLE Loans ADD CONSTRAINT chk_loan_rem_bal CHECK (remaining_balance >= 0.00);
ALTER TABLE Loans ADD CONSTRAINT chk_loan_status CHECK (status IN ('PENDING', 'APPROVED', 'REJECTED', 'PAID'));
ALTER TABLE Payments ADD CONSTRAINT chk_pay_amount CHECK (amount > 0.00);

-- 4. FOREIGN KEYS
ALTER TABLE Role_Permissions ADD CONSTRAINT fk_rp_role FOREIGN KEY (role_id) REFERENCES Roles(role_id) ON DELETE CASCADE;
ALTER TABLE Role_Permissions ADD CONSTRAINT fk_rp_perm FOREIGN KEY (permission_id) REFERENCES Permissions(permission_id) ON DELETE CASCADE;

ALTER TABLE Users ADD CONSTRAINT fk_user_role FOREIGN KEY (role_id) REFERENCES Roles(role_id) ON DELETE SET NULL;

ALTER TABLE Employees ADD CONSTRAINT fk_emp_branch FOREIGN KEY (branch_id) REFERENCES Branches(branch_id) ON DELETE SET NULL;
ALTER TABLE Employees ADD CONSTRAINT fk_emp_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE SET NULL;

ALTER TABLE Accounts ADD CONSTRAINT fk_acc_cust FOREIGN KEY (customer_id) REFERENCES Customers(customer_id) ON DELETE CASCADE;

ALTER TABLE Transactions ADD CONSTRAINT fk_tx_acc FOREIGN KEY (account_id) REFERENCES Accounts(account_id) ON DELETE CASCADE;

ALTER TABLE Loans ADD CONSTRAINT fk_loan_cust FOREIGN KEY (customer_id) REFERENCES Customers(customer_id) ON DELETE CASCADE;

ALTER TABLE Payments ADD CONSTRAINT fk_pay_loan FOREIGN KEY (loan_id) REFERENCES Loans(loan_id) ON DELETE CASCADE;

ALTER TABLE Beneficiaries ADD CONSTRAINT fk_benef_cust FOREIGN KEY (customer_id) REFERENCES Customers(customer_id) ON DELETE CASCADE;

ALTER TABLE Audit_Log ADD CONSTRAINT fk_audit_user FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE SET NULL;

PROMPT Database constraints added successfully.
