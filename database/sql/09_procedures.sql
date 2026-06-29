-- 09_procedures.sql
-- Standalone database PL/SQL procedures

-- 1. Create Customer
CREATE OR REPLACE PROCEDURE sp_create_customer(
    p_name IN VARCHAR2,
    p_email IN VARCHAR2,
    p_phone IN VARCHAR2,
    p_address IN VARCHAR2,
    p_dob IN DATE,
    p_cust_id OUT NUMBER
) IS
BEGIN
    SELECT seq_customers.NEXTVAL INTO p_cust_id FROM DUAL;
    INSERT INTO Customers (customer_id, full_name, email, phone, address, date_of_birth, status)
    VALUES (p_cust_id, p_name, p_email, p_phone, p_address, p_dob, 'ACTIVE');
END;
/

-- 2. Update Customer
CREATE OR REPLACE PROCEDURE sp_update_customer(
    p_cust_id IN NUMBER,
    p_name IN VARCHAR2,
    p_email IN VARCHAR2,
    p_phone IN VARCHAR2,
    p_address IN VARCHAR2
) IS
BEGIN
    UPDATE Customers
    SET full_name = p_name,
        email = p_email,
        phone = p_phone,
        address = p_address
    WHERE customer_id = p_cust_id;
    
    IF SQL%ROWCOUNT = 0 THEN
        raise_application_error(-20001, 'Customer not found.');
    END IF;
END;
/

-- 3. Open Account
CREATE OR REPLACE PROCEDURE sp_open_account(
    p_cust_id IN NUMBER,
    p_type IN VARCHAR2,
    p_overdraft IN NUMBER,
    p_acc_id OUT NUMBER
) IS
    v_acc_num VARCHAR2(20);
BEGIN
    SELECT seq_accounts.NEXTVAL INTO p_acc_id FROM DUAL;
    v_acc_num := TO_CHAR(p_acc_id);
    
    INSERT INTO Accounts (account_id, customer_id, account_number, account_type, balance, status, overdraft_limit)
    VALUES (p_acc_id, p_cust_id, v_acc_num, p_type, 0.00, 'ACTIVE', p_overdraft);
END;
/

-- 4. Close Account
CREATE OR REPLACE PROCEDURE sp_close_account(
    p_acc_id IN NUMBER
) IS
    v_bal NUMBER(15,2);
BEGIN
    SELECT balance INTO v_bal FROM Accounts WHERE account_id = p_acc_id;
    IF v_bal != 0.00 THEN
        raise_application_error(-20002, 'Cannot close account. Balance must be exactly 0. Current balance: $' || v_bal);
    END IF;

    UPDATE Accounts SET status = 'CLOSED' WHERE account_id = p_acc_id;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        raise_application_error(-20003, 'Account not found.');
END;
/

-- 5. Deposit
CREATE OR REPLACE PROCEDURE sp_deposit(
    p_acc_id IN NUMBER,
    p_amount IN NUMBER,
    p_desc IN VARCHAR2,
    p_ref IN VARCHAR2
) IS
BEGIN
    -- Balances are updated via database triggers automatically when inserting a Transaction!
    -- Hence, we only insert into Transactions table.
    INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description)
    VALUES (seq_transactions.NEXTVAL, p_acc_id, 'DEPOSIT', p_amount, p_ref, p_desc);
END;
/

-- 6. Withdraw
CREATE OR REPLACE PROCEDURE sp_withdraw(
    p_acc_id IN NUMBER,
    p_amount IN NUMBER,
    p_desc IN VARCHAR2,
    p_ref IN VARCHAR2
) IS
    v_bal NUMBER(15,2);
    v_overdraft NUMBER(15,2);
    v_type VARCHAR2(20);
BEGIN
    SELECT balance, overdraft_limit, account_type INTO v_bal, v_overdraft, v_type
    FROM Accounts WHERE account_id = p_acc_id FOR UPDATE;

    -- Concurrency check. Trigger will also raise error, but we do preliminary check
    IF v_type = 'SAVINGS' AND (v_bal - p_amount) < 0 THEN
        raise_application_error(-20004, 'Savings account cannot overdraft below zero.');
    ELSIF v_type = 'CHECKING' AND (v_bal - p_amount) < -v_overdraft THEN
        raise_application_error(-20005, 'Withdrawal exceeds checking overdraft limit.');
    END IF;

    INSERT INTO Transactions (transaction_id, account_id, transaction_type, amount, reference, description)
    VALUES (seq_transactions.NEXTVAL, p_acc_id, 'WITHDRAWAL', p_amount, p_ref, p_desc);
END;
/

-- 7. Transfer
CREATE OR REPLACE PROCEDURE sp_transfer(
    p_src_acc_id IN NUMBER,
    p_dest_acc_num IN VARCHAR2,
    p_amount IN NUMBER,
    p_desc IN VARCHAR2,
    p_ref IN VARCHAR2
) IS
    v_bal NUMBER(15,2);
    v_overdraft NUMBER(15,2);
    v_type VARCHAR2(20);
    v_dest_acc_id NUMBER;
BEGIN
    -- Check source balance
    SELECT balance, overdraft_limit, account_type INTO v_bal, v_overdraft, v_type
    FROM Accounts WHERE account_id = p_src_acc_id FOR UPDATE;

    IF v_type = 'SAVINGS' AND (v_bal - p_amount) < 0 THEN
        raise_application_error(-20004, 'Savings account cannot overdraft below zero.');
    ELSIF v_type = 'CHECKING' AND (v_bal - p_amount) < -v_overdraft THEN
        raise_application_error(-20005, 'Transfer exceeds overdraft limit.');
    END IF;

    -- Find target account
    SELECT account_id INTO v_dest_acc_id FROM Accounts WHERE account_number = p_dest_acc_num;

    -- Insert source debit transaction
    INSERT INTO Transactions (transaction_id, account_id, receiver_account, transaction_type, amount, reference, description)
    VALUES (seq_transactions.NEXTVAL, p_src_acc_id, p_dest_acc_num, 'TRANSFER', p_amount, p_ref, p_desc);

    -- Insert target credit transaction
    INSERT INTO Transactions (transaction_id, account_id, receiver_account, transaction_type, amount, reference, description)
    VALUES (seq_transactions.NEXTVAL, v_dest_acc_id, NULL, 'DEPOSIT', p_amount, p_ref || '-R', 'Transfer from ' || p_src_acc_id || ': ' || p_desc);

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        raise_application_error(-20006, 'Target account not found.');
END;
/

-- 8. Apply Loan
CREATE OR REPLACE PROCEDURE sp_apply_loan(
    p_cust_id IN NUMBER,
    p_type IN VARCHAR2,
    p_amount IN NUMBER,
    p_rate IN NUMBER,
    p_months IN NUMBER,
    p_loan_id OUT NUMBER
) IS
BEGIN
    SELECT seq_loans.NEXTVAL INTO p_loan_id FROM DUAL;
    
    INSERT INTO Loans (loan_id, customer_id, loan_type, amount, interest_rate, remaining_balance, status, due_date)
    VALUES (p_loan_id, p_cust_id, p_type, p_amount, p_rate, p_amount, 'PENDING', ADD_MONTHS(SYSDATE, p_months));
END;
/

-- 9. Approve Loan
CREATE OR REPLACE PROCEDURE sp_approve_loan(
    p_loan_id IN NUMBER,
    p_user_id IN NUMBER -- The manager user id
) IS
    v_cust_id NUMBER;
    v_amount NUMBER(15,2);
    v_acc_id NUMBER;
    v_ref VARCHAR2(50);
BEGIN
    -- Check status
    SELECT customer_id, amount INTO v_cust_id, v_amount
    FROM Loans WHERE loan_id = p_loan_id AND status = 'PENDING' FOR UPDATE;

    -- Set approved
    UPDATE Loans SET status = 'APPROVED' WHERE loan_id = p_loan_id;

    -- Find first checking account for payout
    SELECT MIN(account_id) INTO v_acc_id FROM Accounts WHERE customer_id = v_cust_id AND status = 'ACTIVE' AND account_type = 'CHECKING';

    IF v_acc_id IS NULL THEN
        -- Fallback to opening one
        sp_open_account(v_cust_id, 'CHECKING', 500.00, v_acc_id);
    END IF;

    -- Deposit payout
    v_ref := 'LN-PAYOUT-' || p_loan_id;
    sp_deposit(v_acc_id, v_amount, 'Loan Payout id ' || p_loan_id, v_ref);
    
    -- Log manual audit trace
    INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value)
    VALUES (seq_audit_log.NEXTVAL, p_user_id, 'LOAN_APPROVAL', 'Loans', 'PENDING', 'APPROVED (Loan ID: ' || p_loan_id || ')');

EXCEPTION
    WHEN NO_DATA_FOUND THEN
        raise_application_error(-20007, 'Loan is not in PENDING state or does not exist.');
END;
/

-- 10. Pay Loan
CREATE OR REPLACE PROCEDURE sp_pay_loan(
    p_loan_id IN NUMBER,
    p_acc_id IN NUMBER,
    p_amount IN NUMBER,
    p_ref IN VARCHAR2,
    p_pay_id OUT NUMBER
) IS
    v_bal NUMBER(15,2);
    v_rem NUMBER(15,2);
BEGIN
    -- Select remaining balance
    SELECT remaining_balance INTO v_rem FROM Loans WHERE loan_id = p_loan_id FOR UPDATE;
    
    IF v_rem <= 0.00 THEN
        raise_application_error(-20008, 'Loan is already settled.');
    END IF;

    IF p_amount > v_rem THEN
        raise_application_error(-20009, 'Payment amount exceeds loan outstanding balance.');
    END IF;

    -- Select customer account balance
    SELECT balance INTO v_bal FROM Accounts WHERE account_id = p_acc_id FOR UPDATE;
    IF v_bal < p_amount THEN
        raise_application_error(-20010, 'Insufficient funds in the source account to pay loan.');
    END IF;

    -- Perform debit
    sp_withdraw(p_acc_id, p_amount, 'Repayment Loan id: ' || p_loan_id, p_ref);

    -- Insert Payment
    SELECT seq_payments.NEXTVAL INTO p_pay_id FROM DUAL;
    INSERT INTO Payments (payment_id, loan_id, amount, payment_method, reference)
    VALUES (p_pay_id, p_loan_id, p_amount, 'ACCOUNT_DEBIT', p_ref);

    -- Update remaining balance (This will trigger trg_loans update balance or handle manually)
    UPDATE Loans 
    SET remaining_balance = remaining_balance - p_amount
    WHERE loan_id = p_loan_id;

    -- Set status paid if settled
    IF (v_rem - p_amount) <= 0.00 THEN
        UPDATE Loans SET status = 'PAID' WHERE loan_id = p_loan_id;
    END IF;
END;
/

PROMPT Standalone procedures registered successfully.
