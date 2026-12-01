const express = require('express');
const { protect } = require('../middleware/auth');
const { getDashboardSummary } = require('../controllers/dashboardController');

const router = express.Router();
router.use(protect);

router.get('/', getDashboardSummary);

module.exports = router;