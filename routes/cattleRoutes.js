const express = require('express');
const { protect } = require('../middleware/auth');
const { getCattle, addCattle, updateCattle, deleteCattle } = require('../controllers/cattleController');

const router = express.Router();
router.use(protect);

router.route('/').get(getCattle).post(addCattle);
router.route('/:id').put(updateCattle).delete(deleteCattle);

module.exports = router;