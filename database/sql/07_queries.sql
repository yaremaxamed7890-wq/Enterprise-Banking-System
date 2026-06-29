-- 07_queries.sql
-- 20+ Professional reporting, analytical, and management queries

-- 1. Fetch all accounts with customer details (INNER JOIN)
SELECT a.account_number, a.account_type, a.balance, c.full_name, c.email
FROM Accounts a
JOIN Customers c ON a.customer_id = c.customer_id
ORDER BY a.balance DESC;

-- 2. Fetch all customers and their active accounts count (LEFT JOIN & GROUP BY)
SELECT c.full_name, c.email, COUNT(a.account_id) AS account_count
FROM Customers c
LEFT JOIN Accounts a ON c.customer_id = a.customer_id AND a.status = 'ACTIVE'
GROUP BY c.full_name, c.email
ORDER BY account_count DESC;

-- 3. Find employees and their associated branches (RIGHT JOIN)
SELECT e.name AS employee_name, e.position, b.branch_name
FROM Employees e
RIGHT JOIN Branches b ON e.branch_id = b.branch_id
ORDER BY b.branch_name;

-- 4. Full outer join on customers and loans to verify credit profiles
SELECT c.full_name, l.loan_id, l.amount, l.status
FROM Customers c
FULL OUTER JOIN Loans l ON c.customer_id = l.customer_id
ORDER BY c.full_name;

-- 5. Identify high-value checking accounts with balance > $10,000 (HAVING)
SELECT c.full_name, SUM(a.balance) AS total_savings
FROM Customers c
JOIN Accounts a ON c.customer_id = a.customer_id
WHERE a.account_type = 'CHECKING'
GROUP BY c.full_name
HAVING SUM(a.balance) > 10000.00;

-- 6. Subquery to identify customers who have active loans exceeding $50,000
SELECT full_name, email 
FROM Customers 
WHERE customer_id IN (
    SELECT customer_id FROM Loans WHERE amount > 50000.00 AND status = 'APPROVED'
);

-- 7. Rank accounts by balance within checking vs savings (DENSE_RANK)
SELECT 
    account_number,
    account_type,
    balance,
    DENSE_RANK() OVER (PARTITION BY account_type ORDER BY balance DESC) AS balance_rank
FROM Accounts
WHERE status = 'ACTIVE';

-- 8. Row Numbering transactions for statement sorting
SELECT 
    transaction_id,
    account_id,
    amount,
    transaction_type,
    ROW_NUMBER() OVER (PARTITION BY account_id ORDER BY transaction_date DESC) AS tx_order
FROM Transactions;

-- 9. Rank loans by principal amount (RANK)
SELECT 
    loan_id,
    customer_id,
    amount,
    RANK() OVER (ORDER BY amount DESC) as principal_rank
FROM Loans
WHERE status = 'APPROVED';

-- 10. Net transaction volume breakdown by type (Aggregate Functions)
SELECT 
    transaction_type,
    COUNT(*) AS total_count,
    SUM(amount) AS total_sum,
    AVG(amount) AS average_amount,
    MIN(amount) AS minimum_amount,
    MAX(amount) AS maximum_amount
FROM Transactions
GROUP BY transaction_type;

-- 11. Fetch branch employee counts and total branch salary (Subquery in join)
SELECT b.branch_name, emp_stats.total_salary, emp_stats.head_count
FROM Branches b
LEFT JOIN (
    SELECT branch_id, COUNT(*) AS head_count, SUM(salary) AS total_salary
    FROM (
        -- Emulating standard salary in subquery since salary belongs to Employees or custom fields
        SELECT branch_id, 4500.00 AS salary FROM Employees
    )
    GROUP BY branch_id
) emp_stats ON b.branch_id = emp_stats.branch_id;

-- 12. List customers without any active accounts (NOT EXISTS)
SELECT c.customer_id, c.full_name
FROM Customers c
WHERE NOT EXISTS (
    SELECT 1 FROM Accounts a WHERE a.customer_id = c.customer_id AND a.status = 'ACTIVE'
);

-- 13. Monthly deposit statistics for current year
SELECT 
    TO_CHAR(transaction_date, 'YYYY-MM') AS month,
    SUM(amount) AS total_deposited
FROM Transactions
WHERE transaction_type = 'DEPOSIT'
GROUP BY TO_CHAR(transaction_date, 'YYYY-MM')
ORDER BY month DESC;

-- 14. Top Customer borrowers with remaining loan balances
SELECT c.full_name, SUM(l.remaining_balance) AS total_debt
FROM Customers c
JOIN Loans l ON c.customer_id = l.customer_id
WHERE l.status = 'APPROVED'
GROUP BY c.full_name
ORDER BY total_debt DESC;

-- 15. Audit changes count per table
SELECT table_name, action, COUNT(*) AS change_count
FROM Audit_Log
GROUP BY table_name, action
ORDER BY change_count DESC;

-- 16. Checking Account balance ratio compared to bank total deposits (Analytical Ratio)
SELECT 
    account_number,
    balance,
    ROUND(balance / SUM(balance) OVER () * 100, 2) AS pct_share
FROM Accounts
WHERE status = 'ACTIVE' AND account_type = 'CHECKING';

-- 17. Find the most recent transaction for every account (Subquery + Row Number)
SELECT account_number, transaction_type, amount, transaction_date
FROM (
    SELECT a.account_number, t.transaction_type, t.amount, t.transaction_date,
           ROW_NUMBER() OVER (PARTITION BY t.account_id ORDER BY t.transaction_date DESC) as rn
    FROM Transactions t
    JOIN Accounts a ON t.account_id = a.account_id
)
WHERE rn = 1;

-- 18. Count active loans and total active debt per customer
SELECT customer_id, COUNT(loan_id) AS active_loans, SUM(remaining_balance) AS active_debt
FROM Loans
WHERE status = 'APPROVED'
GROUP BY customer_id;

-- 19. Retrieve transaction statement history with target account names
SELECT 
    t.reference,
    a.account_number AS source,
    t.receiver_account AS target,
    t.amount,
    t.transaction_type,
    t.transaction_date
FROM Transactions t
JOIN Accounts a ON t.account_id = a.account_id
ORDER BY t.transaction_date DESC;

-- 20. Monthly revenue breakdown from loan payments
SELECT 
    TO_CHAR(payment_date, 'YYYY-MM') AS month,
    SUM(amount) AS revenue_received
FROM Payments
GROUP BY TO_CHAR(payment_date, 'YYYY-MM')
ORDER BY month DESC;

-- 21. Users mapping with their branch and roles
SELECT u.username, r.role_name, b.branch_name
FROM Users u
JOIN Roles r ON u.role_id = r.role_id
LEFT JOIN Employees e ON u.user_id = e.user_id
LEFT JOIN Branches b ON e.branch_id = b.branch_id;
