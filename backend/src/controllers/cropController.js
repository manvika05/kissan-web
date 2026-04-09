const cropService = require('../services/cropService');

const getAllCrops = async (req, res) => {
  const crops = await cropService.getAllCrops();
  res.json(crops);
};

const getCropById = async (req, res) => {
  const crop = await cropService.getCropById(req.params.id);
  res.json(crop);
};

module.exports = {
  getAllCrops,
  getCropById,
};
