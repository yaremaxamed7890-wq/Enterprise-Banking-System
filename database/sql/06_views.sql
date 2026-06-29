-- 06_views.sql
-- Create database views for unified reporting and analytical queries

-- Drop views if they exist to support clean re-runs
DECLARE
   PROCEDURE drop_view(p_view_name VARCHAR2) IS
   BEGIN
      EXECUTE IMMEDIATE 'DROP VIEW ' || p_view_name;
   EXCEPTION
      WHEN OTHERS THEN
         IF SQLCODE != -942 THEN
            RAISE;
         END IF;
   END;
BEGIN
   drop_view('vw_customer_summary');
   drop_view('vw_account_details');
   drop_view('vw_transaction_history');
   drop_view('vw_loan_details');
   drop_view('vw_audit_details');
END;
/

-- 1. Customer Portfolio View
CREATE OR REPLACE VIEW vw_customer_summary AS
SELECT 
    c.customer_id,
    c.full_name,
    c.email,
    c.phone,
    c.address,
    c.date_of_birth,
    c.status AS customer_status,
    c.created_at AS registered_at,
    COUNT(a.account_id) AS total_accounts,
    NVL(SUM(a.balance), 0) AS total_balance
FROM Customers c
LEFT JOIN Accounts a ON c.customer_id = a.customer_id AND a.status = 'ACTIVE'
GROUP BY 
    c.customer_id, c.full_name, c.email, c.phone, 
    c.address, c.date_of_birth, c.status, c.created_at;

-- 2. Account Details View
CREATE OR REPLACE VIEW vw_account_details AS
SELECT 
    a.account_id,
    a.account_number,
    a.account_type,
    a.balance,
    a.status AS account_status,
    a.opened_date,
    a.overdraft_limit,
    c.customer_id,
    c.full_name AS customer_name,
    c.email AS customer_email
FROM Accounts a
JOIN Customers c ON a.customer_id = c.customer_id;

-- 3. Transaction History View
CREATE OR REPLACE VIEW vw_transaction_history AS
SELECT 
    t.transaction_id,
    t.account_id,
    a.account_number AS source_account,
    c.customer_id AS source_customer_id,
    c.full_name AS source_customer_name,
    t.receiver_account AS target_account,
    rc.full_name AS target_customer_name,
    t.transaction_type,
    t.amount,
    t.reference,
    t.description,
    t.transaction_date
FROM Transactions t
JOIN Accounts a ON t.account_id = a.account_id
JOIN Customers c ON a.customer_id = c.customer_id
LEFT JOIN Accounts ra ON t.receiver_account = ra.account_number
LEFT JOIN Customers rc ON ra.customer_id = rc.customer_id;

-- 4. Loan Details View
CREATE OR REPLACE VIEW vw_loan_details AS
SELECT 
    l.loan_id,
    l.customer_id,
    c.full_name AS customer_name,
    l.loan_type,
    l.amount AS principal,
    l.interest_rate,
    l.remaining_balance,
    l.loan_date,
    l.due_date,
    l.status AS loan_status,
    NVL((SELECT SUM(amount) FROM Payments WHERE loan_id = l.loan_id), 0) AS total_paid
FROM Loans l
JOIN Customers c ON l.customer_id = c.customer_id;

-- 5. Audit Log Details View
CREATE OR REPLACE VIEW vw_audit_details AS
SELECT 
    a.audit_id,
    a.action_date AS action_timestamp,
    a.action,
    a.table_name,
    a.record_id,
    a.ip_address,
    a.old_values,
    a.new_values,
    u.username AS operator_username
FROM Audit_Log a
LEFT JOIN Users u ON a.user_id = u.user_id;

PROMPT Database views generated successfully.
