
var express = require('express');
var router = express.Router();

var authController = require('../controllers/authController.js');
var auth = require('../middleware/auth.js');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/me', auth, authController.getMe);

module.exports = router;
