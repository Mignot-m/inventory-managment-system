const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

console.log('🔧 Auth routes loaded');

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected route (verify token)
router.get('/verify', authController.verifyToken);

module.exports = router;