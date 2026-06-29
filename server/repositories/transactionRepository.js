/**
 * Transaction Repository Layer
 */
const db = require('../config/database');

async function findAll(filters = {}) {
  let query = `SELECT transaction_id, account_id, source_account, source_customer_id, source_customer_name, 
                      target_account, target_customer_name, transaction_type, amount, reference, description, transaction_date 
               FROM vw_transaction_history WHERE 1=1`;
  const binds = {};

  if (filters.account_id) {
    query += ` AND account_id = :account_id`;
    binds.account_id = filters.account_id;
  }

  if (filters.customer_id) {
    query += ` AND (source_customer_id = :customer_id OR target_account IN (SELECT account_number FROM Accounts WHERE customer_id = :customer_id))`;
    binds.customer_id = filters.customer_id;
  }

  query += ` ORDER BY transaction_date DESC`;
  const result = await db.execute(query, binds);
  return result.rows;
}

async function findById(id) {
  const query = `SELECT transaction_id, account_id, source_account, source_customer_id, source_customer_name, 
                        target_account, target_customer_name, transaction_type, amount, reference, description, transaction_date 
                 FROM vw_transaction_history 
                 WHERE transaction_id = :id`;
  const result = await db.execute(query, { id });
  return result.rows[0] || null;
}

async function deposit(data) {
  const plsql = `BEGIN BANKING_PKG.Deposit(:acc_id, :amount, :description, :ref); END;`;
  const binds = {
    acc_id: data.accountId,
    amount: data.amount,
    description: data.description,
    ref: data.reference
  };
  await db.execute(plsql, binds);
  return true;
}

async function withdraw(data) {
  const plsql = `BEGIN BANKING_PKG.Withdraw(:acc_id, :amount, :description, :ref); END;`;
  const binds = {
    acc_id: data.accountId,
    amount: data.amount,
    description: data.description,
    ref: data.reference
  };
  await db.execute(plsql, binds);
  return true;
}

async function transfer(data) {
  const plsql = `BEGIN BANKING_PKG.Transfer_Funds(:src_acc_id, :dest_acc_num, :amount, :description, :ref); END;`;
  const binds = {
    src_acc_id: data.sourceAccountId,
    dest_acc_num: data.destinationAccountNumber,
    amount: data.amount,
    description: data.description,
    ref: data.reference
  };
  await db.execute(plsql, binds);
  return true;
}

module.exports = {
  findAll,
  findById,
  deposit,
  withdraw,
  transfer
};
