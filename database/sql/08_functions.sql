-- 08_functions.sql
-- Standalone database PL/SQL functions

-- 1. Calculate Simple Interest for loans
CREATE OR REPLACE FUNCTION fn_calculate_interest(
    p_principal IN NUMBER,
    p_rate IN NUMBER,
    p_term_months IN NUMBER
) RETURN NUMBER IS
BEGIN
    RETURN ROUND(p_principal * (p_rate / 100) * (p_term_months / 12), 2);
END;
/

-- 2. Retrieve remaining loan balance
CREATE OR REPLACE FUNCTION fn_remaining_loan(
    p_loan_id IN NUMBER
) RETURN NUMBER IS
    v_rem NUMBER(15,2) := 0.00;
BEGIN
    SELECT remaining_balance INTO v_rem FROM Loans WHERE loan_id = p_loan_id;
    RETURN v_rem;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN 0.00;
END;
/

-- 3. Retrieve account balance
CREATE OR REPLACE FUNCTION fn_account_balance(
    p_account_id IN NUMBER
) RETURN NUMBER IS
    v_bal NUMBER(15,2) := 0.00;
BEGIN
    SELECT balance INTO v_bal FROM Accounts WHERE account_id = p_account_id;
    RETURN v_bal;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN -1.00;
END;
/

-- 4. Count active accounts for a customer
CREATE OR REPLACE FUNCTION fn_cust_total_accounts(
    p_customer_id IN NUMBER
) RETURN NUMBER IS
    v_count NUMBER := 0;
BEGIN
    SELECT COUNT(*) INTO v_count FROM Accounts WHERE customer_id = p_customer_id AND status = 'ACTIVE';
    RETURN v_count;
END;
/

-- 5. Count active loans for a customer
CREATE OR REPLACE FUNCTION fn_cust_loan_count(
    p_customer_id IN NUMBER
) RETURN NUMBER IS
    v_count NUMBER := 0;
BEGIN
    SELECT COUNT(*) INTO v_count FROM Loans WHERE customer_id = p_customer_id AND status = 'APPROVED';
    RETURN v_count;
END;
/

-- 6. Calculate total branch monthly revenue (payments received)
CREATE OR REPLACE FUNCTION fn_monthly_revenue(
    p_month_str IN VARCHAR2 -- format 'YYYY-MM'
) RETURN NUMBER IS
    v_revenue NUMBER(15,2) := 0.00;
BEGIN
    SELECT NVL(SUM(amount), 0.00) INTO v_revenue 
    FROM Payments 
    WHERE TO_CHAR(payment_date, 'YYYY-MM') = p_month_str;
    RETURN v_revenue;
END;
/

-- 7. Get overdraft limit of checking account
CREATE OR REPLACE FUNCTION fn_get_overdraft_limit(
    p_account_id IN NUMBER
) RETURN NUMBER IS
    v_limit NUMBER(15,2) := 0.00;
BEGIN
    SELECT overdraft_limit INTO v_limit FROM Accounts WHERE account_id = p_account_id;
    RETURN v_limit;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN 0.00;
END;
/

-- 8. Verify if account status is active
CREATE OR REPLACE FUNCTION fn_is_account_active(
    p_account_id IN NUMBER
) RETURN NUMBER IS
    v_status VARCHAR2(20);
BEGIN
    SELECT status INTO v_status FROM Accounts WHERE account_id = p_account_id;
    IF v_status = 'ACTIVE' THEN
        RETURN 1;
    ELSE
        RETURN 0;
    END IF;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN 0;
END;
/

-- 9. Check authorization permission mapping
CREATE OR REPLACE FUNCTION fn_is_authorized_react(
    p_user_id IN NUMBER,
    p_perm_name IN VARCHAR2
) RETURN NUMBER IS
    v_count NUMBER := 0;
BEGIN
    SELECT COUNT(*) INTO v_count
    FROM Users u
    JOIN Roles r ON u.role_id = r.role_id
    JOIN Role_Permissions rp ON r.role_id = rp.role_id
    JOIN Permissions p ON rp.permission_id = p.permission_id
    WHERE u.user_id = p_user_id AND p.permission_name = p_perm_name AND u.status = 'ACTIVE';
    
    IF v_count > 0 THEN
        RETURN 1;
    ELSE
        RETURN 0;
    END IF;
EXCEPTION
    WHEN OTHERS THEN
        RETURN 0;
END;
/

-- 10. Fetch current employee branch ID
CREATE OR REPLACE FUNCTION fn_get_emp_branch(
    p_user_id IN NUMBER
) RETURN NUMBER IS
    v_branch NUMBER := NULL;
BEGIN
    SELECT branch_id INTO v_branch FROM Employees WHERE user_id = p_user_id;
    RETURN v_branch;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN NULL;
END;
/

PROMPT Stored functions created.
