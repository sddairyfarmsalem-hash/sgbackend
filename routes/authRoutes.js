const express = require('express');
const { loginFarm } = require('../controllers/authController');

const router = express.Router();
router.post('/login', loginFarm);

module.exports = router;