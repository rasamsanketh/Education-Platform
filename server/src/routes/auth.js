const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { signupValidator, loginValidator } = require('../validators/authValidators');
const { validationResult } = require('express-validator');

// POST /auth/signup
router.post('/signup', signupValidator, authController.signup);

// POST /auth/login
router.post('/login', loginValidator, authController.login);

module.exports = router;
