const express = require('express');
const { protect } = require('../middleware/auth');
const { getMilkLogs, addMilkLog, settleMilkPayout, deleteMilkLog } = require('../controllers/milkController');

const router = express.Router();
router.use(protect);

router.route('/').get(getMilkLogs).post(addMilkLog);
router.patch('/settle', settleMilkPayout);
router.delete('/:id', deleteMilkLog);

module.exports = router;