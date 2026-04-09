const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const publicRoutes = require('./routes/publicRoutes');
const farmerRoutes = require('./routes/farmerRoutes');
const buyerRoutes = require('./routes/buyerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/farmer', farmerRoutes);
app.use('/buyer', buyerRoutes);
app.use('/admin', adminRoutes);
app.use('/', publicRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
