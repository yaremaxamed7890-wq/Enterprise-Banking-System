-- 14_reports.sql
-- Reports compiler package returning Oracle SYS_REFCURSORs

CREATE OR REPLACE PACKAGE REPORTS_PKG IS
    PROCEDURE Get_Customer_Report(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Account_Report(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Transaction_Report(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Loan_Report(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Monthly_Deposit_Report(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Monthly_Withdrawal_Report(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Revenue_Report(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Top_Customers(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Inactive_Customers(o_cursor OUT SYS_REFCURSOR);
    PROCEDURE Get_Audit_Report(o_cursor OUT SYS_REFCURSOR);
END REPORTS_PKG;
/

CREATE OR REPLACE PACKAGE BODY REPORTS_PKG IS

    -- 1. Customer Report
    PROCEDURE Get_Customer_Report(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT customer_id, full_name, email, phone, status, created_at,
                   fn_cust_total_accounts(customer_id) as total_accounts,
                   fn_cust_loan_count(customer_id) as total_loans
            FROM Customers
            ORDER BY full_name ASC;
    END Get_Customer_Report;

    -- 2. Account Report
    PROCEDURE Get_Account_Report(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT account_id, customer_id, account_number, account_type, balance, status, opened_date
            FROM Accounts
            ORDER BY account_number ASC;
    END Get_Account_Report;

    -- 3. Transaction Report
    PROCEDURE Get_Transaction_Report(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT t.transaction_id, t.account_id, a.account_number, t.receiver_account,
                   t.transaction_type, t.amount, t.reference, t.description, t.transaction_date
            FROM Transactions t
            JOIN Accounts a ON t.account_id = a.account_id
            ORDER BY t.transaction_date DESC;
    END Get_Transaction_Report;

    -- 4. Loan Report
    PROCEDURE Get_Loan_Report(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT l.loan_id, l.customer_id, c.full_name as customer_name, l.loan_type,
                   l.amount, l.interest_rate, l.remaining_balance, l.loan_date, l.due_date, l.status
            FROM Loans l
            JOIN Customers c ON l.customer_id = c.customer_id
            ORDER BY l.loan_date DESC;
    END Get_Loan_Report;

    -- 5. Monthly Deposit Report
    PROCEDURE Get_Monthly_Deposit_Report(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT TO_CHAR(transaction_date, 'YYYY-MM') AS month,
                   COUNT(*) as tx_count,
                   SUM(amount) as total_deposited
            FROM Transactions
            WHERE transaction_type = 'DEPOSIT'
            GROUP BY TO_CHAR(transaction_date, 'YYYY-MM')
            ORDER BY month DESC;
    END Get_Monthly_Deposit_Report;

    -- 6. Monthly Withdrawal Report
    PROCEDURE Get_Monthly_Withdrawal_Report(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT TO_CHAR(transaction_date, 'YYYY-MM') AS month,
                   COUNT(*) as tx_count,
                   SUM(amount) as total_withdrawn
            FROM Transactions
            WHERE transaction_type = 'WITHDRAWAL'
            GROUP BY TO_CHAR(transaction_date, 'YYYY-MM')
            ORDER BY month DESC;
    END Get_Monthly_Withdrawal_Report;

    -- 7. Revenue Report
    PROCEDURE Get_Revenue_Report(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT TO_CHAR(payment_date, 'YYYY-MM') AS month,
                   COUNT(*) as payment_count,
                   SUM(amount) as total_revenue
            FROM Payments
            GROUP BY TO_CHAR(payment_date, 'YYYY-MM')
            ORDER BY month DESC;
    END Get_Revenue_Report;

    -- 8. Top Customers (By Total balance)
    PROCEDURE Get_Top_Customers(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT * FROM (
                SELECT c.customer_id, c.full_name, c.email, 
                       NVL(SUM(a.balance), 0) as aggregate_balance,
                       DENSE_RANK() OVER (ORDER BY NVL(SUM(a.balance), 0) DESC) as wealth_rank
                FROM Customers c
                LEFT JOIN Accounts a ON c.customer_id = a.customer_id AND a.status = 'ACTIVE'
                GROUP BY c.customer_id, c.full_name, c.email
            ) WHERE wealth_rank <= 10;
    END Get_Top_Customers;

    -- 9. Inactive Customers (No active accounts)
    PROCEDURE Get_Inactive_Customers(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT c.customer_id, c.full_name, c.email, c.phone, c.status
            FROM Customers c
            WHERE NOT EXISTS (
                SELECT 1 FROM Accounts a WHERE a.customer_id = c.customer_id AND a.status = 'ACTIVE'
            );
    END Get_Inactive_Customers;

    -- 10. Audit Report
    PROCEDURE Get_Audit_Report(o_cursor OUT SYS_REFCURSOR) IS
    BEGIN
        OPEN o_cursor FOR
            SELECT a.audit_id, NVL(u.username, 'System') as operator, a.action, a.table_name, a.old_value, a.new_value, a.ip_address, a.created_at
            FROM Audit_Log a
            LEFT JOIN Users u ON a.user_id = u.user_id
            ORDER BY a.created_at DESC;
    END Get_Audit_Report;

END REPORTS_PKG;
/

PROMPT Reports compilation package REPORTS_PKG created.
