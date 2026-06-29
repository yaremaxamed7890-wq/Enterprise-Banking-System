-- 04_sequences.sql
-- Create sequences for primary keys in the React system schema

DECLARE
   PROCEDURE drop_seq(p_seq_name VARCHAR2) IS
   BEGIN
      EXECUTE IMMEDIATE 'DROP SEQUENCE ' || p_seq_name;
   EXCEPTION
      WHEN OTHERS THEN
         IF SQLCODE != -2289 THEN
            RAISE;
         END IF;
   END;
BEGIN
   drop_seq('seq_branches');
   drop_seq('seq_roles');
   drop_seq('seq_permissions');
   drop_seq('seq_users');
   drop_seq('seq_employees');
   drop_seq('seq_customers');
   drop_seq('seq_accounts');
   drop_seq('seq_transactions');
   drop_seq('seq_loans');
   drop_seq('seq_payments');
   drop_seq('seq_beneficiaries');
   drop_seq('seq_audit_log');
END;
/

CREATE SEQUENCE seq_branches START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_roles START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_permissions START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_users START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_employees START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_customers START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_accounts START WITH 1000000001 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_transactions START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_loans START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_payments START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_beneficiaries START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;
CREATE SEQUENCE seq_audit_log START WITH 1 INCREMENT BY 1 NOCACHE NOCYCLE;

PROMPT Database sequences registered successfully.
