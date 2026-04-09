const cropService = require('../services/cropService');
const orderService = require('../services/orderService');

const getFarmerCrops = async (req, res) => {
  const crops = await cropService.getFarmerCrops(req.user.id);
  res.json(crops);
};

const createFarmerCrop = async (req, res) => {
  const crop = await cropService.createFarmerCrop(req.user.id, req.body);
  res.json(crop);
};

const updateFarmerCrop = async (req, res) => {
  const crop = await cropService.updateFarmerCrop(req.user.id, req.params.id, req.body);
  res.json(crop);
};

const deleteFarmerCrop = async (req, res) => {
  const result = await cropService.deleteFarmerCrop(req.user.id, req.params.id);
  res.json(result);
};

const getFarmerOrders = async (req, res) => {
  const orders = await orderService.getFarmerOrders(req.user.id);
  res.json(orders);
};

module.exports = {
  getFarmerCrops,
  createFarmerCrop,
  updateFarmerCrop,
  deleteFarmerCrop,
  getFarmerOrders,
};
