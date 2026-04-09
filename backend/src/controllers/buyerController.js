const cropService = require('../services/cropService');
const orderService = require('../services/orderService');

const getBuyerCrops = async (req, res) => {
  const crops = await cropService.getAllCrops();
  res.json(crops);
};

const createBuyerOrder = async (req, res) => {
  const order = await orderService.createBuyerOrder(req.user.id, req.body);
  res.json(order);
};

const getBuyerOrders = async (req, res) => {
  const orders = await orderService.getBuyerOrders(req.user.id);
  res.json(orders);
};

const checkout = async (req, res) => {
  res.json({ success: true, message: 'Checkout completed', data: req.body });
};

module.exports = {
  getBuyerCrops,
  createBuyerOrder,
  getBuyerOrders,
  checkout,
};
