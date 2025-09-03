const express = require('express');
const TransferController = require('../controllers/transferController');
const TransferService = require('../services/transferService'); // Certifique-se que exporta uma classe

const router = express.Router();
const transferService = new TransferService(); // Instancia o service
const transferController = new TransferController(transferService); // Passa o service para o controller

router.post('/transfer', transferController.transferValue.bind(transferController));

module.exports = router;