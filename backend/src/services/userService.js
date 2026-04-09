const User = require('../../models/User');

const getAllUsers = async () => User.find().select('-password').sort({ createdAt: -1 });

const updateUserRole = async (userId, role) => {
  const user = await User.findByIdAndUpdate(userId, { role }, { new: true }).select('-password');
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return { success: true, user };
};

const deleteUser = async (userId) => {
  const user = await User.findByIdAndDelete(userId);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return { success: true };
};

module.exports = {
  getAllUsers,
  updateUserRole,
  deleteUser,
};
