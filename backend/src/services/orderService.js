const Order = require('../../models/Order');

const getFarmerOrders = async (farmerId) => Order.find({ farmerId }).sort({ createdAt: -1 });

const createBuyerOrder = async (buyerId, payload) => {
  const order = new Order({ ...payload, buyerId });
  await order.save();
  return order;
};

const getBuyerOrders = async (buyerId) => Order.find({ buyerId }).sort({ createdAt: -1 });

const getAllOrders = async () => Order.find().sort({ createdAt: -1 });

module.exports = {
  getFarmerOrders,
  createBuyerOrder,
  getBuyerOrders,
  getAllOrders,
};
