/**
 * Account Repository Layer
 */
const db = require('../config/database');

async function findAll(filters = {}) {
  let query = `SELECT account_id, account_number, account_type, balance, account_status AS status, opened_date, overdraft_limit, customer_id, customer_name, customer_email 
               FROM vw_account_details WHERE 1=1`;
  const binds = {};

  if (filters.customer_id) {
    query += ` AND customer_id = :customer_id`;
    binds.customer_id = filters.customer_id;
  }
  
  if (filters.account_type) {
    query += ` AND account_type = :account_type`;
    binds.account_type = filters.account_type;
  }
  
  if (filters.status) {
    query += ` AND account_status = :status`;
    binds.status = filters.status;
  }

  query += ` ORDER BY opened_date DESC`;
  const result = await db.execute(query, binds);
  return result.rows;
}

async function findById(id) {
  const query = `SELECT account_id, account_number, account_type, balance, account_status AS status, opened_date, overdraft_limit, customer_id, customer_name, customer_email 
                 FROM vw_account_details 
                 WHERE account_id = :id`;
  const result = await db.execute(query, { id });
  return result.rows[0] || null;
}

async function findByNumber(accNum) {
  const query = `SELECT account_id, account_number, account_type, balance, account_status AS status, opened_date, overdraft_limit, customer_id, customer_name, customer_email 
                 FROM vw_account_details 
                 WHERE account_number = :accNum`;
  const result = await db.execute(query, { accNum });
  return result.rows[0] || null;
}

async function open(accountData) {
  const plsql = `BEGIN BANKING_PKG.Open_Account(:cust_id, :type, :overdraft, :acc_id); END;`;
  
  const binds = {
    cust_id: accountData.customerId,
    type: accountData.accountType,
    overdraft: accountData.overdraftLimit || 0,
    acc_id: { type: db.oracledb.NUMBER, dir: db.oracledb.BIND_OUT }
  };

  const result = await db.execute(plsql, binds);
  return result.outBinds.acc_id;
}

async function close(id) {
  const plsql = `BEGIN BANKING_PKG.Close_Account(:id); END;`;
  await db.execute(plsql, { id });
  return true;
}

module.exports = {
  findAll,
  findById,
  findByNumber,
  open,
  close
};
