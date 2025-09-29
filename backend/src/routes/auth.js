const express = require('express');
const router = express.Router();


// Cadastro de usuário
router.post('/register', require('../controllers/registerController'));

// Login de usuário
router.post('/login', require('../controllers/auth/loginController'));

module.exports = router;
