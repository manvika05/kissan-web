const express = require('express');
const asyncHandler = require('../middlewares/asyncHandler');
const { authenticateToken } = require('../middlewares/authMiddleware');
const { authorizeRole } = require('../middlewares/roleMiddleware');
const adminController = require('../controllers/adminController');

const router = express.Router();

router.use(authenticateToken, authorizeRole('admin'));

router.get('/users', asyncHandler(adminController.getUsers));
router.get('/crops', asyncHandler(adminController.getCrops));
router.get('/orders', asyncHandler(adminController.getOrders));
router.put('/users/:id/role', asyncHandler(adminController.updateRole));
router.delete('/users/:id', asyncHandler(adminController.deleteUser));

module.exports = router;
