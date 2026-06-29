-- 12_indexes.sql
-- Performance tuning indexes on foreign keys and compound search columns

CREATE INDEX idx_users_role_react ON Users(role_id);
CREATE INDEX idx_employees_branch_react ON Employees(branch_id);
CREATE INDEX idx_employees_user_react ON Employees(user_id);
CREATE INDEX idx_accounts_cust_react ON Accounts(customer_id);
CREATE INDEX idx_transactions_acc_react ON Transactions(account_id);
CREATE INDEX idx_loans_cust_react ON Loans(customer_id);
CREATE INDEX idx_payments_loan_react ON Payments(loan_id);
CREATE INDEX idx_beneficiaries_cust_react ON Beneficiaries(customer_id);

CREATE INDEX idx_transactions_date_react ON Transactions(transaction_date);
CREATE INDEX idx_transactions_dt_type_react ON Transactions(transaction_date, transaction_type);
CREATE INDEX idx_customers_names_react ON Customers(full_name);

PROMPT Performance indexes configured.
