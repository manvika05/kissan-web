const User = require('../../models/User');
const {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
} = require('../utils/jwt');

const login = async ({ email, password, role }) => {
  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user || !(await user.comparePassword(password)) || user.role !== role) {
    const error = new Error('Invalid credentials or role');
    error.statusCode = 401;
    throw error;
  }

  return {
    accessToken: generateAccessToken(user),
    refreshToken: generateRefreshToken(user),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const register = async ({ email, password, name, role, phone, location }) => {
  if (!name || !email || !password || !role) {
    const error = new Error('name, email, password and role are required');
    error.statusCode = 400;
    throw error;
  }

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    const error = new Error('Email already exists');
    error.statusCode = 409;
    throw error;
  }

  const user = new User({
    name,
    email: email.toLowerCase(),
    password,
    role,
    phone,
    location,
  });

  await user.save();

  return {
    accessToken: generateAccessToken(user),
    refreshToken: generateRefreshToken(user),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const refresh = async (refreshToken) => {
  if (!refreshToken) {
    const error = new Error('Refresh token required');
    error.statusCode = 401;
    throw error;
  }

  const decoded = verifyToken(refreshToken);
  if (!decoded) {
    const error = new Error('Invalid refresh token');
    error.statusCode = 403;
    throw error;
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return {
    accessToken: generateAccessToken(user),
    refreshToken: generateRefreshToken(user),
  };
};

const getCurrentUser = async (userId) => {
  const user = await User.findById(userId).select('-password');
  if (!user) {
    const error = new Error('User not found');
    error.statusCode = 404;
    throw error;
  }

  return user;
};

module.exports = {
  login,
  register,
  refresh,
  getCurrentUser,
};
