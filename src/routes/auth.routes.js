const express = require('express');
const router = express.Router();

const authController = require('../controllers/auth.controller');

// окно (HTMX)
router.get('/window', authController.getAuthWindow);

// логин
router.post('/login', authController.login);

// регистрация
router.post('/register', authController.register);

module.exports = router;