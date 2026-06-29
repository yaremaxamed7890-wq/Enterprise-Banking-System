-- 15_grants.sql
-- Database roles and authorization isolation queries

DECLARE
   PROCEDURE drop_role(p_role_name VARCHAR2) IS
   BEGIN
      EXECUTE IMMEDIATE 'DROP ROLE ' || p_role_name;
   EXCEPTION
      WHEN OTHERS THEN
         IF SQLCODE != -1919 THEN
            RAISE;
         END IF;
   END;
BEGIN
   drop_role('rl_banking_readonly2');
   drop_role('rl_banking_execution2');
END;
/

CREATE ROLE rl_banking_readonly2;
CREATE ROLE rl_banking_execution2;

GRANT SELECT ON Branches TO rl_banking_readonly2;
GRANT SELECT ON Roles TO rl_banking_readonly2;
GRANT SELECT ON Permissions TO rl_banking_readonly2;
GRANT SELECT ON Role_Permissions TO rl_banking_readonly2;
GRANT SELECT ON Users TO rl_banking_readonly2;
GRANT SELECT ON Employees TO rl_banking_readonly2;
GRANT SELECT ON Customers TO rl_banking_readonly2;
GRANT SELECT ON Accounts TO rl_banking_readonly2;
GRANT SELECT ON Transactions TO rl_banking_readonly2;
GRANT SELECT ON Loans TO rl_banking_readonly2;
GRANT SELECT ON Payments TO rl_banking_readonly2;
GRANT SELECT ON Beneficiaries TO rl_banking_readonly2;
GRANT SELECT ON Audit_Log TO rl_banking_readonly2;

GRANT EXECUTE ON BANKING_PKG TO rl_banking_execution2;
GRANT EXECUTE ON REPORTS_PKG TO rl_banking_execution2;
GRANT EXECUTE ON SESSION_PKG TO rl_banking_execution2;

PROMPT Grants and security roles deployed.
