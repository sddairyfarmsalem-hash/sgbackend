const express = require('express');
const { protect } = require('../middleware/auth');
const { getHealthLogs, addHealthLog } = require('../controllers/healthController');

const router = express.Router();
router.use(protect);

router.route('/').get(getHealthLogs).post(addHealthLog);

module.exports = router;