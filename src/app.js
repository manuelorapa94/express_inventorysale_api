const express = require('express');
const bodyParser = require('body-parser');
const productRoutes = require('./routes/productRoutes');
const salesRoutes = require('./routes/salesRoutes');
const branchRoutes = require('./routes/branchRoutes');
const stockRoutes = require('./routes/stockRoutes');
const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const categoriesRoutes = require('./routes/categoryRoutes');
const priceRoutes = require('./routes/priceRoutes');
const reportRoutes = require('./routes/reportRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const setupSwagger = require('./config/swagger');
const authenticateToken = require('./middleware/authMiddleware');

const app = express();
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);

app.use('/api/products', authenticateToken, productRoutes);
app.use('/api/sales', authenticateToken, salesRoutes);
app.use('/api/branches', authenticateToken, branchRoutes);
app.use('/api/stock', authenticateToken, stockRoutes);
app.use('/api/users', authenticateToken, userRoutes);
app.use('/api/categories', authenticateToken, categoriesRoutes);
app.use('/api/prices', authenticateToken, priceRoutes);
app.use('/api/reports', authenticateToken, reportRoutes);
app.use('/api/dashboard', authenticateToken, dashboardRoutes);
    
setupSwagger(app);

module.exports = app;