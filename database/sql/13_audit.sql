-- 13_audit.sql
-- Stateful session package and auditing triggers for React schema tables

CREATE OR REPLACE PACKAGE SESSION_PKG IS
    g_user_id NUMBER := NULL;
    g_ip_address VARCHAR2(50) := '127.0.0.1';
    
    PROCEDURE Set_Session(p_user_id IN NUMBER, p_ip_address IN VARCHAR2);
    FUNCTION Get_User_Id RETURN NUMBER;
    FUNCTION Get_IP RETURN VARCHAR2;
END SESSION_PKG;
/

CREATE OR REPLACE PACKAGE BODY SESSION_PKG IS
    PROCEDURE Set_Session(p_user_id IN NUMBER, p_ip_address IN VARCHAR2) IS
    BEGIN
        g_user_id := p_user_id;
        g_ip_address := p_ip_address;
    END Set_Session;

    FUNCTION Get_User_Id RETURN NUMBER IS
    BEGIN
        RETURN g_user_id;
    END Get_User_Id;

    FUNCTION Get_IP RETURN VARCHAR2 IS
    BEGIN
        RETURN g_ip_address;
    END Get_IP;
END SESSION_PKG;
/

-- Audit trigger on Customers Table
CREATE OR REPLACE TRIGGER trg_audit_cust_react
AFTER INSERT OR UPDATE OR DELETE ON Customers
FOR EACH ROW
DECLARE
    v_action VARCHAR2(20);
    v_old VARCHAR2(4000) := NULL;
    v_new VARCHAR2(4000) := NULL;
    v_rec NUMBER;
BEGIN
    IF INSERTING THEN
        v_action := 'INSERT';
        v_rec := :NEW.customer_id;
        v_new := 'Name: ' || :NEW.full_name || '; Email: ' || :NEW.email || '; Status: ' || :NEW.status;
    ELSIF UPDATING THEN
        v_action := 'UPDATE';
        v_rec := :NEW.customer_id;
        v_old := 'Name: ' || :OLD.full_name || '; Email: ' || :OLD.email || '; Status: ' || :OLD.status;
        v_new := 'Name: ' || :NEW.full_name || '; Email: ' || :NEW.email || '; Status: ' || :NEW.status;
    ELSIF DELETING THEN
        v_action := 'DELETE';
        v_rec := :OLD.customer_id;
        v_old := 'Name: ' || :OLD.full_name || '; Email: ' || :OLD.email || '; Status: ' || :OLD.status;
    END IF;

    INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address)
    VALUES (seq_audit_log.NEXTVAL, SESSION_PKG.Get_User_Id, v_action, 'Customers', v_old, v_new, SESSION_PKG.Get_IP);
END;
/

-- Audit trigger on Accounts Table
CREATE OR REPLACE TRIGGER trg_audit_acc_react
AFTER INSERT OR UPDATE OR DELETE ON Accounts
FOR EACH ROW
DECLARE
    v_action VARCHAR2(20);
    v_old VARCHAR2(4000) := NULL;
    v_new VARCHAR2(4000) := NULL;
    v_rec NUMBER;
BEGIN
    IF INSERTING THEN
        v_action := 'INSERT';
        v_rec := :NEW.account_id;
        v_new := 'Num: ' || :NEW.account_number || '; Type: ' || :NEW.account_type || '; Bal: ' || :NEW.balance || '; Status: ' || :NEW.status;
    ELSIF UPDATING THEN
        v_action := 'UPDATE';
        v_rec := :NEW.account_id;
        v_old := 'Num: ' || :OLD.account_number || '; Type: ' || :OLD.account_type || '; Bal: ' || :OLD.balance || '; Status: ' || :OLD.status;
        v_new := 'Num: ' || :NEW.account_number || '; Type: ' || :NEW.account_type || '; Bal: ' || :NEW.balance || '; Status: ' || :NEW.status;
    ELSIF DELETING THEN
        v_action := 'DELETE';
        v_rec := :OLD.account_id;
        v_old := 'Num: ' || :OLD.account_number || '; Type: ' || :OLD.account_type || '; Bal: ' || :OLD.balance || '; Status: ' || :OLD.status;
    END IF;

    INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address)
    VALUES (seq_audit_log.NEXTVAL, SESSION_PKG.Get_User_Id, v_action, 'Accounts', v_old, v_new, SESSION_PKG.Get_IP);
END;
/

-- Audit trigger on Loans Table
CREATE OR REPLACE TRIGGER trg_audit_loans_react
AFTER INSERT OR UPDATE OR DELETE ON Loans
FOR EACH ROW
DECLARE
    v_action VARCHAR2(20);
    v_old VARCHAR2(4000) := NULL;
    v_new VARCHAR2(4000) := NULL;
    v_rec NUMBER;
BEGIN
    IF INSERTING THEN
        v_action := 'INSERT';
        v_rec := :NEW.loan_id;
        v_new := 'Type: ' || :NEW.loan_type || '; Amt: ' || :NEW.amount || '; Status: ' || :NEW.status;
    ELSIF UPDATING THEN
        v_action := 'UPDATE';
        v_rec := :NEW.loan_id;
        v_old := 'Type: ' || :OLD.loan_type || '; Amt: ' || :OLD.amount || '; Status: ' || :OLD.status;
        v_new := 'Type: ' || :NEW.loan_type || '; Amt: ' || :NEW.amount || '; Status: ' || :NEW.status;
    ELSIF DELETING THEN
        v_action := 'DELETE';
        v_rec := :OLD.loan_id;
        v_old := 'Type: ' || :OLD.loan_type || '; Amt: ' || :OLD.amount || '; Status: ' || :OLD.status;
    END IF;

    INSERT INTO Audit_Log (audit_id, user_id, action, table_name, old_value, new_value, ip_address)
    VALUES (seq_audit_log.NEXTVAL, SESSION_PKG.Get_User_Id, v_action, 'Loans', v_old, v_new, SESSION_PKG.Get_IP);
END;
/

PROMPT Session package and audit triggers created.
