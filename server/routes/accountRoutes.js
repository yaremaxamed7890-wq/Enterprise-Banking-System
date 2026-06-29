const express = require('express');
const router = express.Router();
const accountController = require('../controllers/accountController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', restrictTo('VIEW_ACCOUNT'), accountController.getAll);
router.get('/:id', restrictTo('VIEW_ACCOUNT'), accountController.getById);
router.post('/open', restrictTo('OPEN_ACCOUNT'), accountController.open);
router.put('/close', restrictTo('CLOSE_ACCOUNT'), accountController.close);

module.exports = router;
