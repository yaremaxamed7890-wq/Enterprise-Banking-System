/**
 * Report Repository Layer - Handles Oracle Cursor fetching
 */
const db = require('../config/database');

async function fetchCursorReport(procedureName) {
  let conn;
  let resultSet;
  try {
    const pool = db.oracledb.getPool();
    conn = await pool.getConnection();
    
    const result = await conn.execute(
      `BEGIN REPORTS_PKG.${procedureName}(:rc); END;`,
      {
        rc: { type: db.oracledb.CURSOR, dir: db.oracledb.BIND_OUT }
      }
    );

    resultSet = result.outBinds.rc;
    const rows = [];
    let row;
    
    // Fetch row by row from the SYS_REFCURSOR
    while ((row = await resultSet.getRow())) {
      // Normalize object keys to lowercase for standard API usage
      const normalizedRow = {};
      for (const key in row) {
        normalizedRow[key.toLowerCase()] = row[key];
      }
      rows.push(normalizedRow);
    }
    
    return rows;
  } catch (err) {
    console.error(`Error compiling cursor report ${procedureName}:`, err.message);
    throw err;
  } finally {
    if (resultSet) {
      try {
        await resultSet.close();
      } catch (e) {
        console.error('Error closing result set:', e.message);
      }
    }
    if (conn) {
      try {
        await conn.close();
      } catch (e) {
        console.error('Error closing connection:', e.message);
      }
    }
  }
}

/**
 * Fetch dashboard statistics
 */
async function getDashboardStats() {
  const customers = await db.execute("SELECT COUNT(*) AS count FROM Customers WHERE status = 'ACTIVE'");
  const accounts = await db.execute("SELECT COUNT(*) AS count FROM Accounts WHERE status = 'ACTIVE'");
  const deposits = await db.execute("SELECT SUM(balance) AS total FROM Accounts WHERE status = 'ACTIVE'");
  const loans = await db.execute("SELECT SUM(amount) AS total FROM Loans WHERE status = 'APPROVED'");
  const pendingLoans = await db.execute("SELECT COUNT(*) AS count FROM Loans WHERE status = 'PENDING'");
  const payments = await db.execute("SELECT SUM(amount) AS total FROM Payments");

  return {
    totalCustomers: customers.rows[0]?.COUNT || 0,
    totalAccounts: accounts.rows[0]?.COUNT || 0,
    totalDeposits: deposits.rows[0]?.TOTAL || 0,
    totalLoans: loans.rows[0]?.TOTAL || 0,
    pendingLoansCount: pendingLoans.rows[0]?.COUNT || 0,
    revenue: payments.rows[0]?.TOTAL || 0
  };
}

module.exports = {
  fetchCursorReport,
  getDashboardStats
};
