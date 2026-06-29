/**
 * Report Controller Layer
 */
const reportService = require('../services/reportService');

async function getDashboard(req, res) {
  try {
    const report = await reportService.getDashboardReport();
    res.status(200).json({ success: true, data: report });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getCustomers(req, res) {
  try {
    const data = await reportService.getCustomerReport();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getAccounts(req, res) {
  try {
    const data = await reportService.getAccountReport();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getTransactions(req, res) {
  try {
    const data = await reportService.getTransactionReport();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getLoans(req, res) {
  try {
    const data = await reportService.getLoanReport();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getMonthlyDeposits(req, res) {
  try {
    const data = await reportService.getMonthlyDepositReport();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getMonthlyWithdrawals(req, res) {
  try {
    const data = await reportService.getMonthlyWithdrawalReport();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getRevenue(req, res) {
  try {
    const data = await reportService.getRevenueReport();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getTopCustomers(req, res) {
  try {
    const data = await reportService.getTopCustomers();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getInactiveCustomers(req, res) {
  try {
    const data = await reportService.getInactiveCustomers();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

async function getAudit(req, res) {
  try {
    const data = await reportService.getAuditReport();
    res.status(200).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
}

module.exports = {
  getDashboard,
  getCustomers,
  getAccounts,
  getTransactions,
  getLoans,
  getMonthlyDeposits,
  getMonthlyWithdrawals,
  getRevenue,
  getTopCustomers,
  getInactiveCustomers,
  getAudit
};
