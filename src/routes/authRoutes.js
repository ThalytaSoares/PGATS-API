const express = require('express');
const AuthController = require('../controllers/authController');
const AuthService = require('../services/authService'); // Importe seu service

const router = express.Router();
const authService = new AuthService(); // Instancie o service
const authController = new AuthController(authService); // Passe o service para o controller

router.post('/register', authController.registerUser.bind(authController));
router.post('/login', authController.loginUser.bind(authController));

module.exports = router;