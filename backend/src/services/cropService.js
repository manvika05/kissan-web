const Crop = require('../../models/Crop');

const getAllCrops = async () => Crop.find().sort({ createdAt: -1 });

const getCropById = async (cropId) => {
  const crop = await Crop.findById(cropId);
  if (!crop) {
    const error = new Error('Crop not found');
    error.statusCode = 404;
    throw error;
  }

  return crop;
};

const getFarmerCrops = async (farmerId) => Crop.find({ farmerId }).sort({ createdAt: -1 });

const createFarmerCrop = async (farmerId, payload) => {
  const crop = new Crop({ ...payload, farmerId });
  await crop.save();
  return crop;
};

const updateFarmerCrop = async (farmerId, cropId, payload) => {
  const crop = await Crop.findOneAndUpdate(
    { _id: cropId, farmerId },
    payload,
    { new: true }
  );

  if (!crop) {
    const error = new Error('Crop not found');
    error.statusCode = 404;
    throw error;
  }

  return crop;
};

const deleteFarmerCrop = async (farmerId, cropId) => {
  const crop = await Crop.findOneAndDelete({ _id: cropId, farmerId });
  if (!crop) {
    const error = new Error('Crop not found');
    error.statusCode = 404;
    throw error;
  }

  return { success: true };
};

module.exports = {
  getAllCrops,
  getCropById,
  getFarmerCrops,
  createFarmerCrop,
  updateFarmerCrop,
  deleteFarmerCrop,
};
