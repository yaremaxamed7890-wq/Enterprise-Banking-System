const express = require('express');
const router = express.Router();
const customerController = require('../controllers/customerController');
const { protect, restrictTo } = require('../middleware/authMiddleware');

router.use(protect);

router.get('/', restrictTo('VIEW_CUSTOMER'), customerController.getAll);
router.get('/:id', restrictTo('VIEW_CUSTOMER'), customerController.getById);
router.post('/', restrictTo('CREATE_CUSTOMER'), customerController.create);
router.put('/:id', restrictTo('UPDATE_CUSTOMER'), customerController.update);
router.delete('/:id', restrictTo('DELETE_CUSTOMER'), customerController.remove);

module.exports = router;
