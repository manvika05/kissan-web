const userService = require('../services/userService');
const cropService = require('../services/cropService');
const orderService = require('../services/orderService');

const getUsers = async (req, res) => {
  const users = await userService.getAllUsers();
  res.json(users);
};

const getCrops = async (req, res) => {
  const crops = await cropService.getAllCrops();
  res.json(crops);
};

const getOrders = async (req, res) => {
  const orders = await orderService.getAllOrders();
  res.json(orders);
};

const updateRole = async (req, res) => {
  const result = await userService.updateUserRole(req.params.id, req.body.role);
  res.json(result);
};

const deleteUser = async (req, res) => {
  const result = await userService.deleteUser(req.params.id);
  res.json(result);
};

module.exports = {
  getUsers,
  getCrops,
  getOrders,
  updateRole,
  deleteUser,
};
