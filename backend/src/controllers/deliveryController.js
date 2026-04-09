const { calculateDeliveryCost } = require('../services/deliveryService');

const calculate = (req, res) => {
  const result = calculateDeliveryCost(req.body);
  res.json(result);
};

module.exports = { calculate };
