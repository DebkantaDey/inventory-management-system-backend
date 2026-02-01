require("dotenv").config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const errorHandler = require('./middleware/error');
const connectDB = require('./config/db');


const authRoutes = require('./route/auth-routes');
const productRoutes = require('./route/product-routes');
const orderRoutes = require('./route/order-routes');
const supplierRoutes = require('./route/supplier-routes');
const dashboardRoutes = require('./route/dashboard-routes');

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use(errorHandler);


connectDB();
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
