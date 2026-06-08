const express = require('express');
const router = express.Router();

const authController = require('../controllers/auth.controller');
const profileController = require('../controllers/profile.controller');

router.get('/profile', profileController.renderProfile);

router.post('/login', authController.login);

router.post('/register', authController.register);

router.post('/logout', authController.logout);

module.exports = router;