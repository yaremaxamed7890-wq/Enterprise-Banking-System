const express = require('express');
const router = express.Router();
const loanController = require('../controllers/loanController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', restrictTo('VIEW_LOAN'), loanController.getAll);
router.get('/:id', restrictTo('VIEW_LOAN'), loanController.getById);
router.post('/apply', restrictTo('APPLY_LOAN'), loanController.apply);
router.put('/approve', restrictTo('APPROVE_LOAN'), loanController.approve);

// Payments endpoints
router.post('/pay', restrictTo('PAY_LOAN'), loanController.pay);
router.get('/payments/history', restrictTo('VIEW_LOAN'), loanController.getPayments);

module.exports = router;
