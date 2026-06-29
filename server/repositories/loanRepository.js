/**
 * Loan Repository Layer
 */
const db = require('../config/database');

async function findAll(filters = {}) {
  let query = `SELECT loan_id, customer_id, customer_name, loan_type, principal, interest_rate, remaining_balance, loan_date, due_date, loan_status AS status, total_paid 
               FROM vw_loan_details WHERE 1=1`;
  const binds = {};

  if (filters.customer_id) {
    query += ` AND customer_id = :customer_id`;
    binds.customer_id = filters.customer_id;
  }
  
  if (filters.status) {
    query += ` AND loan_status = :status`;
    binds.status = filters.status;
  }

  query += ` ORDER BY loan_date DESC`;
  const result = await db.execute(query, binds);
  return result.rows;
}

async function findById(id) {
  const query = `SELECT loan_id, customer_id, customer_name, loan_type, principal, interest_rate, remaining_balance, loan_date, due_date, loan_status AS status, total_paid 
                 FROM vw_loan_details 
                 WHERE loan_id = :id`;
  const result = await db.execute(query, { id });
  return result.rows[0] || null;
}

async function apply(loanData) {
  const plsql = `BEGIN BANKING_PKG.Apply_Loan(:cust_id, :type, :amount, :rate, :months, :loan_id); END;`;
  
  const binds = {
    cust_id: loanData.customerId,
    type: loanData.loanType,
    amount: loanData.amount,
    rate: loanData.interestRate,
    months: loanData.termMonths,
    loan_id: { type: db.oracledb.NUMBER, dir: db.oracledb.BIND_OUT }
  };

  const result = await db.execute(plsql, binds);
  return result.outBinds.loan_id;
}

async function approve(loanId, userId) {
  const plsql = `BEGIN BANKING_PKG.Approve_Loan(:loanId, :userId); END;`;
  await db.execute(plsql, { loanId, userId });
  return true;
}

async function pay(paymentData) {
  const plsql = `BEGIN BANKING_PKG.Process_Payment(:loanId, :accId, :amount, :ref, :payId); END;`;
  
  const binds = {
    loanId: paymentData.loanId,
    accId: paymentData.accountId,
    amount: paymentData.amount,
    ref: paymentData.reference,
    payId: { type: db.oracledb.NUMBER, dir: db.oracledb.BIND_OUT }
  };

  const result = await db.execute(plsql, binds);
  return result.outBinds.payId;
}

async function findPayments(filters = {}) {
  let query = `SELECT p.payment_id, p.loan_id, p.amount, p.payment_method, p.payment_date, p.reference, c.full_name AS customer_name, l.loan_type
               FROM Payments p
               JOIN Loans l ON p.loan_id = l.loan_id
               JOIN Customers c ON l.customer_id = c.customer_id
               WHERE 1=1`;
  const binds = {};
  
  if (filters.loan_id) {
    query += ` AND p.loan_id = :loan_id`;
    binds.loan_id = filters.loan_id;
  }
  
  query += ` ORDER BY p.payment_date DESC`;
  const result = await db.execute(query, binds);
  return result.rows;
}

module.exports = {
  findAll,
  findById,
  apply,
  approve,
  pay,
  findPayments
};
