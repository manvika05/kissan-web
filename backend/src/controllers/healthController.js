const healthCheck = (req, res) => {
  res.json({ message: 'Hello from backend API' });
};

module.exports = { healthCheck };
