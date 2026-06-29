/**
 * Oracle Database Connection Pool configuration using node-oracledb (Thin mode)
 */
const oracledb = require('oracledb');
require('dotenv').config();

// Enable returning rows as JSON-like Objects instead of Arrays
oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;

let pool;

async function initialize() {
  try {
    pool = await oracledb.createPool({
      user: process.env.DB_USER || 'c##banking_admin2',
      password: process.env.DB_PASSWORD || 'Password123',
      connectString: process.env.DB_CONNECTION_STRING || 'localhost:1521/XE',
      poolMax: 10,
      poolMin: 2,
      poolIncrement: 1,
      poolTimeout: 60
    });
    console.log('Oracle Database Connection Pool initialized successfully.');
  } catch (err) {
    console.error('Database connection pool initialization failed:', err.message);
    throw err;
  }
}

async function close() {
  try {
    await pool.close();
    console.log('Oracle Database pool closed.');
  } catch (err) {
    console.error('Failed to close Oracle pool:', err.message);
  }
}

/**
 * Executes a query using a connection from the pool
 * @param {string} sql SQL query or PL/SQL block
 * @param {object|array} binds Bind variables
 * @param {object} options Statement execution options
 * @returns {object} Result object containing rows, outBinds, etc.
 */
async function execute(sql, binds = {}, options = {}) {
  let conn;
  try {
    if (!pool) {
      await initialize();
    }
    conn = await pool.getConnection();
    
    // Default autoCommit to true if not specified
    if (options.autoCommit === undefined) {
      options.autoCommit = true;
    }
    
    const result = await conn.execute(sql, binds, options);
    return result;
  } catch (err) {
    console.error('Query execution error:', err.message, 'SQL:', sql);
    throw err;
  } finally {
    if (conn) {
      try {
        await conn.close(); // Return connection back to the pool
      } catch (err) {
        console.error('Error releasing connection to pool:', err.message);
      }
    }
  }
}

/**
 * Execute session context registration before other operations
 */
async function setSessionContext(userId, ipAddress) {
  const plsql = `BEGIN SESSION_PKG.Set_Session(:user_id, :ip); END;`;
  await execute(plsql, {
    user_id: userId,
    ip: ipAddress || '127.0.0.1'
  });
}

module.exports = {
  initialize,
  close,
  execute,
  setSessionContext,
  oracledb
};
