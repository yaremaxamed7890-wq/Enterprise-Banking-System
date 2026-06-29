-- 10_package.sql
-- Unified package spec and body for BANKING_PKG

CREATE OR REPLACE PACKAGE BANKING_PKG IS
    -- Types for bulk collect features
    TYPE t_accounts_tbl IS TABLE OF Accounts%ROWTYPE;
    
    -- Custom Exceptions
    insufficient_funds_exc EXCEPTION;
    PRAGMA EXCEPTION_INIT(insufficient_funds_exc, -20101);

    -- Functions
    FUNCTION Calculate_Interest(p_principal IN NUMBER, p_rate IN NUMBER, p_term_months IN NUMBER) RETURN NUMBER;
    FUNCTION Get_Remaining_Loan(p_loan_id IN NUMBER) RETURN NUMBER;
    FUNCTION Get_Account_Balance(p_account_id IN NUMBER) RETURN NUMBER;
    FUNCTION Get_Cust_Account_Count(p_cust_id IN NUMBER) RETURN NUMBER;
    FUNCTION Get_Cust_Loan_Count(p_cust_id IN NUMBER) RETURN NUMBER;

    -- Procedures
    PROCEDURE Create_Customer(p_name IN VARCHAR2, p_email IN VARCHAR2, p_phone IN VARCHAR2, p_address IN VARCHAR2, p_dob IN DATE, p_cust_id OUT NUMBER);
    PROCEDURE Update_Customer(p_cust_id IN NUMBER, p_name IN VARCHAR2, p_email IN VARCHAR2, p_phone IN VARCHAR2, p_address IN VARCHAR2);
    PROCEDURE Open_Account(p_cust_id IN NUMBER, p_type IN VARCHAR2, p_overdraft IN NUMBER, p_acc_id OUT NUMBER);
    PROCEDURE Close_Account(p_acc_id IN NUMBER);
    PROCEDURE Deposit(p_acc_id IN NUMBER, p_amount IN NUMBER, p_desc IN VARCHAR2, p_ref IN VARCHAR2);
    PROCEDURE Withdraw(p_acc_id IN NUMBER, p_amount IN NUMBER, p_desc IN VARCHAR2, p_ref IN VARCHAR2);
    PROCEDURE Transfer_Funds(p_src_acc_id IN NUMBER, p_dest_acc_num IN VARCHAR2, p_amount IN NUMBER, p_desc IN VARCHAR2, p_ref IN VARCHAR2);
    PROCEDURE Apply_Loan(p_cust_id IN NUMBER, p_type IN VARCHAR2, p_amount IN NUMBER, p_rate IN NUMBER, p_months IN NUMBER, p_loan_id OUT NUMBER);
    PROCEDURE Approve_Loan(p_loan_id IN NUMBER, p_user_id IN NUMBER);
    PROCEDURE Process_Payment(p_loan_id IN NUMBER, p_acc_id IN NUMBER, p_amount IN NUMBER, p_ref IN VARCHAR2, p_pay_id OUT NUMBER);
    
    -- Bulk interest application using FORALL
    PROCEDURE Batch_Apply_Savings_Interest(p_rate_annual IN NUMBER, p_count OUT NUMBER);
END BANKING_PKG;
/

CREATE OR REPLACE PACKAGE BODY BANKING_PKG IS

    -- 1. Calculate Simple Interest
    FUNCTION Calculate_Interest(p_principal IN NUMBER, p_rate IN NUMBER, p_term_months IN NUMBER) RETURN NUMBER IS
    BEGIN
        RETURN ROUND(p_principal * (p_rate / 100) * (p_term_months / 12), 2);
    END Calculate_Interest;

    -- 2. Retrieve remaining loan balance
    FUNCTION Get_Remaining_Loan(p_loan_id IN NUMBER) RETURN NUMBER IS
        v_rem NUMBER(15,2) := 0.00;
    BEGIN
        SELECT remaining_balance INTO v_rem FROM Loans WHERE loan_id = p_loan_id;
        RETURN v_rem;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN RETURN 0.00;
    END Get_Remaining_Loan;

    -- 3. Retrieve account balance
    FUNCTION Get_Account_Balance(p_account_id IN NUMBER) RETURN NUMBER IS
        v_bal NUMBER(15,2) := 0.00;
    BEGIN
        SELECT balance INTO v_bal FROM Accounts WHERE account_id = p_account_id;
        RETURN v_bal;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN RETURN -1.00;
    END Get_Account_Balance;

    -- 4. Count active accounts for customer
    FUNCTION Get_Cust_Account_Count(p_cust_id IN NUMBER) RETURN NUMBER IS
        v_count NUMBER := 0;
    BEGIN
        SELECT COUNT(*) INTO v_count FROM Accounts WHERE customer_id = p_cust_id AND status = 'ACTIVE';
        RETURN v_count;
    END Get_Cust_Account_Count;

    -- 5. Count active loans for customer
    FUNCTION Get_Cust_Loan_Count(p_cust_id IN NUMBER) RETURN NUMBER IS
        v_count NUMBER := 0;
    BEGIN
        SELECT COUNT(*) INTO v_count FROM Loans WHERE customer_id = p_cust_id AND status = 'APPROVED';
        RETURN v_count;
    END Get_Cust_Loan_Count;

    -- 6. Create Customer
    PROCEDURE Create_Customer(p_name IN VARCHAR2, p_email IN VARCHAR2, p_phone IN VARCHAR2, p_address IN VARCHAR2, p_dob IN DATE, p_cust_id OUT NUMBER) IS
    BEGIN
        sp_create_customer(p_name, p_email, p_phone, p_address, p_dob, p_cust_id);
    END Create_Customer;

    -- 7. Update Customer
    PROCEDURE Update_Customer(p_cust_id IN NUMBER, p_name IN VARCHAR2, p_email IN VARCHAR2, p_phone IN VARCHAR2, p_address IN VARCHAR2) IS
    BEGIN
        sp_update_customer(p_cust_id, p_name, p_email, p_phone, p_address);
    END Update_Customer;

    -- 8. Open Account
    PROCEDURE Open_Account(p_cust_id IN NUMBER, p_type IN VARCHAR2, p_overdraft IN NUMBER, p_acc_id OUT NUMBER) IS
    BEGIN
        sp_open_account(p_cust_id, p_type, p_overdraft, p_acc_id);
    END Open_Account;

    -- 9. Close Account
    PROCEDURE Close_Account(p_acc_id IN NUMBER) IS
    BEGIN
        sp_close_account(p_acc_id);
    END Close_Account;

    -- 10. Deposit
    PROCEDURE Deposit(p_acc_id IN NUMBER, p_amount IN NUMBER, p_desc IN VARCHAR2, p_ref IN VARCHAR2) IS
    BEGIN
        sp_deposit(p_acc_id, p_amount, p_desc, p_ref);
    END Deposit;

    -- 11. Withdraw
    PROCEDURE Withdraw(p_acc_id IN NUMBER, p_amount IN NUMBER, p_desc IN VARCHAR2, p_ref IN VARCHAR2) IS
    BEGIN
        sp_withdraw(p_acc_id, p_amount, p_desc, p_ref);
    END Withdraw;

    -- 12. Transfer
    PROCEDURE Transfer_Funds(p_src_acc_id IN NUMBER, p_dest_acc_num IN VARCHAR2, p_amount IN NUMBER, p_desc IN VARCHAR2, p_ref IN VARCHAR2) IS
    BEGIN
        sp_transfer(p_src_acc_id, p_dest_acc_num, p_amount, p_desc, p_ref);
    END Transfer_Funds;

    -- 13. Apply Loan
    PROCEDURE Apply_Loan(p_cust_id IN NUMBER, p_type IN VARCHAR2, p_amount IN NUMBER, p_rate IN NUMBER, p_months IN NUMBER, p_loan_id OUT NUMBER) IS
    BEGIN
        sp_apply_loan(p_cust_id, p_type, p_amount, p_rate, p_months, p_loan_id);
    END Apply_Loan;

    -- 14. Approve Loan
    PROCEDURE Approve_Loan(p_loan_id IN NUMBER, p_user_id IN NUMBER) IS
    BEGIN
        sp_approve_loan(p_loan_id, p_user_id);
    END Approve_Loan;

    -- 15. Pay Loan
    PROCEDURE Process_Payment(p_loan_id IN NUMBER, p_acc_id IN NUMBER, p_amount IN NUMBER, p_ref IN VARCHAR2, p_pay_id OUT NUMBER) IS
    BEGIN
        sp_pay_loan(p_loan_id, p_acc_id, p_amount, p_ref, p_pay_id);
    END Process_Payment;

    -- 16. Batch Savings Interest using Bulk Collect and FORALL
    PROCEDURE Batch_Apply_Savings_Interest(p_rate_annual IN NUMBER, p_count OUT NUMBER) IS
        v_accs t_accounts_tbl;
        v_monthly_rate NUMBER := (p_rate_annual / 12) / 100;
        v_ref VARCHAR2(50);
    BEGIN
        p_count := 0;
        
        -- Lock active savings
        SELECT * BULK COLLECT INTO v_accs
        FROM Accounts
        WHERE account_type = 'SAVINGS' AND status = 'ACTIVE' FOR UPDATE;
        
        IF v_accs.COUNT = 0 THEN
            RETURN;
        END IF;

        -- Batch update balances in database using FORALL
        FORALL i IN 1..v_accs.COUNT
            UPDATE Accounts
            SET balance = balance + ROUND(v_accs(i).balance * v_monthly_rate, 2)
            WHERE account_id = v_accs(i).account_id;

        -- Record transaction statements
        FOR i IN 1..v_accs.COUNT LOOP
            v_ref := 'INT-CR-' || v_accs(i).account_id || '-' || TO_CHAR(SYSDATE, 'YYYYMMDD');
            INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description)
            VALUES (seq_transactions.NEXTVAL, v_accs(i).account_id, 'DEPOSIT', ROUND(v_accs(i).balance * v_monthly_rate, 2), v_ref, 'EOM Savings Interest Accrual (' || p_rate_annual || '%)');
        END LOOP;
        
        p_count := v_accs.COUNT;
    END Batch_Apply_Savings_Interest;

END BANKING_PKG;
/

PROMPT Package BANKING_PKG compiled successfully.
