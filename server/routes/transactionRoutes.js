const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.use(protect);

router.post('/deposit', restrictTo('DEPOSIT_FUNDS'), transactionController.deposit);
router.post('/withdraw', restrictTo('WITHDRAW_FUNDS'), transactionController.withdraw);
router.post('/transfer', restrictTo('TRANSFER_FUNDS'), transactionController.transfer);

// Detail lookups
router.get('/transactions', restrictTo('VIEW_ACCOUNT'), transactionController.getAll);
router.get('/transactions/:id', restrictTo('VIEW_ACCOUNT'), transactionController.getById);

module.exports = router;
