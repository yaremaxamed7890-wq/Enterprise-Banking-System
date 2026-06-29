/**
 * Customer Repository Layer - Database operations
 */
const db = require('../config/database');

async function findAll(search = '') {
  let query = `SELECT customer_id, full_name, email, phone, address, date_of_birth, customer_status AS status, registered_at, total_accounts, total_balance 
               FROM vw_customer_summary WHERE 1=1`;
  const binds = {};
  
  if (search) {
    query += ` AND (UPPER(full_name) LIKE UPPER(:search) OR UPPER(email) LIKE UPPER(:search) OR phone LIKE :search)`;
    binds.search = `%${search}%`;
  }
  
  query += ` ORDER BY full_name ASC`;
  const result = await db.execute(query, binds);
  return result.rows;
}

async function findById(id) {
  const query = `SELECT customer_id, full_name, email, phone, address, date_of_birth, customer_status AS status, registered_at, total_accounts, total_balance 
                 FROM vw_customer_summary 
                 WHERE customer_id = :id`;
  const result = await db.execute(query, { id });
  return result.rows[0] || null;
}

async function create(customerData) {
  const plsql = `BEGIN BANKING_PKG.Create_Customer(:name, :email, :phone, :address, TO_DATE(:dob, 'YYYY-MM-DD'), :cust_id); END;`;
  
  const binds = {
    name: customerData.fullName,
    email: customerData.email,
    phone: customerData.phone || null,
    address: customerData.address || null,
    dob: customerData.dateOfBirth,
    cust_id: { type: db.oracledb.NUMBER, dir: db.oracledb.BIND_OUT }
  };

  const result = await db.execute(plsql, binds);
  return result.outBinds.cust_id;
}

async function update(id, customerData) {
  const plsql = `BEGIN BANKING_PKG.Update_Customer(:id, :name, :email, :phone, :address); END;`;
  
  const binds = {
    id: id,
    name: customerData.fullName,
    email: customerData.email,
    phone: customerData.phone || null,
    address: customerData.address || null
  };

  await db.execute(plsql, binds);
  return true;
}

async function remove(id) {
  const query = `DELETE FROM Customers WHERE customer_id = :id`;
  await db.execute(query, { id });
  return true;
}

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove
};
