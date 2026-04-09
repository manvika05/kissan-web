const authService = require('../services/authService');

const login = async (req, res) => {
  const result = await authService.login(req.body);
  res.json(result);
};

const register = async (req, res) => {
  const result = await authService.register(req.body);
  res.json(result);
};

const refresh = async (req, res) => {
  const result = await authService.refresh(req.body.refreshToken);
  res.json(result);
};

const me = async (req, res) => {
  const result = await authService.getCurrentUser(req.user.id);
  res.json(result);
};

module.exports = {
  login,
  register,
  refresh,
  me,
};
