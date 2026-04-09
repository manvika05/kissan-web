const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const { authenticateToken } = require('../middlewares/authMiddleware');
const authController = require('../controllers/authController');

const router = express.Router();

router.post('/login', asyncHandler(authController.login));
router.post('/register', asyncHandler(authController.register));
router.post('/refresh', asyncHandler(authController.refresh));
router.get('/me', authenticateToken, asyncHandler(authController.me));

module.exports = router;
