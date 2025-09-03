const express = require('express');
const UserController = require('../controllers/userController');
const UserService = require('../services/userService'); // Importe seu service

const router = express.Router();
const userService = new UserService(); // Instancie o service
const userController = new UserController(userService); // Passe o service para o controller

router.get('/:id', userController.getUser.bind(userController));
router.get('/', userController.getAllUsers.bind(userController));

module.exports = router;