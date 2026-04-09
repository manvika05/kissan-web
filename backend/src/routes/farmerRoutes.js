const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const { authenticateToken } = require('../middlewares/authMiddleware');
const { authorizeRole } = require('../middlewares/roleMiddleware');
const farmerController = require('../controllers/farmerController');

const router = express.Router();

router.use(authenticateToken, authorizeRole('farmer'));

router.get('/crops', asyncHandler(farmerController.getFarmerCrops));
router.post('/crops', asyncHandler(farmerController.createFarmerCrop));
router.put('/crops/:id', asyncHandler(farmerController.updateFarmerCrop));
router.delete('/crops/:id', asyncHandler(farmerController.deleteFarmerCrop));
router.get('/orders', asyncHandler(farmerController.getFarmerOrders));

module.exports = router;
