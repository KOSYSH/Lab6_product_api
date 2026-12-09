require('dotenv').config();

const express = require('express');
const productRoutes = require('./src/routes/productRoutes');
const categoryRoutes = require('./src/routes/categoryRoutes');
const errorHandler = require('./src/middlewares/errorHandler');

const app = express();
app.use(express.json());
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use(errorHandler);

app.listen(process.env.PORT, '127.0.0.1', () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
