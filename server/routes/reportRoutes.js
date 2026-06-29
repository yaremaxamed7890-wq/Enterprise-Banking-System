const express = require('express');
const router = express.Router();
const reportController = require('../controllers/reportController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/dashboard', reportController.getDashboard);
router.get('/customers', restrictTo('VIEW_REPORTS'), reportController.getCustomers);
router.get('/accounts', restrictTo('VIEW_REPORTS'), reportController.getAccounts);
router.get('/transactions', restrictTo('VIEW_REPORTS'), reportController.getTransactions);
router.get('/loans', restrictTo('VIEW_REPORTS'), reportController.getLoans);
router.get('/audit', restrictTo('VIEW_AUDIT'), reportController.getAudit);

// Custom subreports
router.get('/monthly-deposits', restrictTo('VIEW_REPORTS'), reportController.getMonthlyDeposits);
router.get('/monthly-withdrawals', restrictTo('VIEW_REPORTS'), reportController.getMonthlyWithdrawals);
router.get('/revenue', restrictTo('VIEW_REPORTS'), reportController.getRevenue);
router.get('/top-customers', restrictTo('VIEW_REPORTS'), reportController.getTopCustomers);
router.get('/inactive-customers', restrictTo('VIEW_REPORTS'), reportController.getInactiveCustomers);

module.exports = router;
