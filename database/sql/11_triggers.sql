-- 11_triggers.sql
-- Database triggers implementing core banking rules

-- 1. Generate Customer ID automatically
CREATE OR REPLACE TRIGGER trg_customers_pk
BEFORE INSERT ON Customers
FOR EACH ROW
BEGIN
    IF :NEW.customer_id IS NULL THEN
        SELECT seq_customers.NEXTVAL INTO :NEW.customer_id FROM DUAL;
    END IF;
END;
/

-- 2. Generate Account Number automatically
CREATE OR REPLACE TRIGGER trg_accounts_num
BEFORE INSERT ON Accounts
FOR EACH ROW
BEGIN
    IF :NEW.account_id IS NULL THEN
        SELECT seq_accounts.NEXTVAL INTO :NEW.account_id FROM DUAL;
    END IF;
    IF :NEW.account_number IS NULL THEN
        :NEW.account_number := TO_CHAR(:NEW.account_id);
    END IF;
END;
/

-- 3. Update Balance Automatically when a transaction is recorded
CREATE OR REPLACE TRIGGER trg_tx_update_balance
AFTER INSERT ON Transactions
FOR EACH ROW
BEGIN
    IF :NEW.transaction_type = 'DEPOSIT' THEN
        UPDATE Accounts 
        SET balance = balance + :NEW.amount 
        WHERE account_id = :NEW.account_id;
    ELSIF :NEW.transaction_type IN ('WITHDRAWAL', 'TRANSFER') THEN
        UPDATE Accounts 
        SET balance = balance - :NEW.amount 
        WHERE account_id = :NEW.account_id;
    END IF;
END;
/

-- 4. Prevent Negative Balances (Savings >= 0, Checking >= -overdraft)
CREATE OR REPLACE TRIGGER trg_prevent_negative_balance
BEFORE UPDATE OF balance ON Accounts
FOR EACH ROW
BEGIN
    IF :NEW.account_type = 'SAVINGS' AND :NEW.balance < 0.00 THEN
        raise_application_error(-20101, 'Savings Account balance cannot fall below zero. Attempted: $' || :NEW.balance);
    ELSIF :NEW.account_type = 'CHECKING' AND :NEW.balance < -:NEW.overdraft_limit THEN
        raise_application_error(-20102, 'Checking Account balance exceeds approved overdraft limit. Attempted: $' || :NEW.balance || ', Limit: $' || :NEW.overdraft_limit);
    END IF;
END;
/

-- 5. Loan validation: Customer status must be ACTIVE
CREATE OR REPLACE TRIGGER trg_loan_validation
BEFORE INSERT OR UPDATE OF status ON Loans
FOR EACH ROW
WHEN (NEW.status = 'APPROVED')
DECLARE
    v_status VARCHAR2(20);
BEGIN
    SELECT status INTO v_status FROM Customers WHERE customer_id = :NEW.customer_id;
    IF v_status != 'ACTIVE' THEN
        raise_application_error(-20103, 'Cannot approve loan for a suspended or inactive customer profile.');
    END IF;
END;
/

-- 6. Trigger to update remaining balance when a loan is approved
CREATE OR REPLACE TRIGGER trg_loan_approved_payout
BEFORE UPDATE OF status ON Loans
FOR EACH ROW
WHEN (NEW.status = 'APPROVED' AND OLD.status = 'PENDING')
BEGIN
    -- Initialize remaining balance to principal amount
    :NEW.remaining_balance := :NEW.amount;
END;
/

PROMPT Banking triggers compiled successfully.
