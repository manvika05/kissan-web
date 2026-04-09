require('dotenv').config();

const app = require('./src/app');
const { connectDatabase } = require('./src/config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
    console.log(`NODE_ENV=${process.env.NODE_ENV || 'development'}`);
  });
};

startServer();
