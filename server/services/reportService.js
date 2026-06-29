/**
 * Report Service Layer
 */
const reportRepository = require('../repositories/reportRepository');
const db = require('../config/database');

async function getDashboardReport() {
  const stats = await reportRepository.getDashboardStats();
  
  // Fetch account types aggregates
  const accountsResult = await db.execute(
    `SELECT account_type, COUNT(*) AS count FROM Accounts WHERE status = 'ACTIVE' GROUP BY account_type`
  );
  const accountTypes = accountsResult.rows.reduce((acc, curr) => {
    acc[curr.ACCOUNT_TYPE.toLowerCase()] = curr.COUNT;
    return acc;
  }, { checking: 0, savings: 0 });

  // Fetch recent transactions (past 10)
  const recentResult = await db.execute(
    `SELECT t.transaction_id, a.account_number, t.transaction_type, t.amount, t.reference, t.transaction_date, c.full_name AS customer_name
     FROM Transactions t
     JOIN Accounts a ON t.account_id = a.account_id
     JOIN Customers c ON a.customer_id = c.customer_id
     ORDER BY t.transaction_date DESC
     FETCH FIRST 10 ROWS ONLY`
  );
  
  const recentTransactions = recentResult.rows.map(row => ({
    transactionId: row.TRANSACTION_ID,
    accountNumber: row.ACCOUNT_NUMBER,
    transactionType: row.TRANSACTION_TYPE,
    amount: row.AMOUNT,
    reference: row.REFERENCE,
    transactionDate: row.TRANSACTION_DATE,
    customerName: row.CUSTOMER_NAME
  }));

  // Fetch transaction volume metrics by date (past 7 entries)
  const volResult = await db.execute(
    `SELECT TRUNC(transaction_date) as tx_day, 
            SUM(CASE WHEN transaction_type = 'DEPOSIT' THEN amount ELSE 0 END) as deposits,
            SUM(CASE WHEN transaction_type = 'WITHDRAWAL' THEN amount ELSE 0 END) as withdrawals
     FROM Transactions
     GROUP BY TRUNC(transaction_date)
     ORDER BY tx_day ASC
     FETCH FIRST 7 ROWS ONLY`
  );

  const chartData = volResult.rows.map(row => ({
    day: new Date(row.TX_DAY).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    deposits: row.DEPOSITS,
    withdrawals: row.WITHDRAWALS
  }));

  return {
    stats,
    accountTypes,
    recentTransactions,
    chartData
  };
}

async function getCustomerReport() {
  return reportRepository.fetchCursorReport('Get_Customer_Report');
}

async function getAccountReport() {
  return reportRepository.fetchCursorReport('Get_Account_Report');
}

async function getTransactionReport() {
  return reportRepository.fetchCursorReport('Get_Transaction_Report');
}

async function getLoanReport() {
  return reportRepository.fetchCursorReport('Get_Loan_Report');
}

async function getMonthlyDepositReport() {
  return reportRepository.fetchCursorReport('Get_Monthly_Deposit_Report');
}

async function getMonthlyWithdrawalReport() {
  return reportRepository.fetchCursorReport('Get_Monthly_Withdrawal_Report');
}

async function getRevenueReport() {
  return reportRepository.fetchCursorReport('Get_Revenue_Report');
}

async function getTopCustomers() {
  return reportRepository.fetchCursorReport('Get_Top_Customers');
}

async function getInactiveCustomers() {
  return reportRepository.fetchCursorReport('Get_Inactive_Customers');
}

async function getAuditReport() {
  return reportRepository.fetchCursorReport('Get_Audit_Report');
}

module.exports = {
  getDashboardReport,
  getCustomerReport,
  getAccountReport,
  getTransactionReport,
  getLoanReport,
  getMonthlyDepositReport,
  getMonthlyWithdrawalReport,
  getRevenueReport,
  getTopCustomers,
  getInactiveCustomers,
  getAuditReport
};
