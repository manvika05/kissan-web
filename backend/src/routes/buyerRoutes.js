const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const { authenticateToken } = require('../middlewares/authMiddleware');
const { authorizeRole } = require('../middlewares/roleMiddleware');
const buyerController = require('../controllers/buyerController');

const router = express.Router();

router.use(authenticateToken, authorizeRole('buyer'));

router.get('/crops', asyncHandler(buyerController.getBuyerCrops));
router.post('/orders', asyncHandler(buyerController.createBuyerOrder));
router.get('/orders', asyncHandler(buyerController.getBuyerOrders));
router.post('/checkout', asyncHandler(buyerController.checkout));

module.exports = router;
