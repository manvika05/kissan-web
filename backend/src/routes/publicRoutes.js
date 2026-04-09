const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const cropController = require('../controllers/cropController');
const deliveryController = require('../controllers/deliveryController');
const { healthCheck } = require('../controllers/healthController');

const router = express.Router();

router.get('/crops', asyncHandler(cropController.getAllCrops));
router.get('/crops/:id', asyncHandler(cropController.getCropById));
router.post('/delivery/calculate', deliveryController.calculate);
router.get('/', healthCheck);

module.exports = router;
