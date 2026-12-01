const express = require('express');
const { protect } = require('../middleware/auth');
const { getTransactions, addTransaction, deleteTransaction } = require('../controllers/transactionController');

const router = express.Router();
router.use(protect);

router.route('/').get(getTransactions).post(addTransaction);
router.delete('/:id', deleteTransaction);

module.exports = router;