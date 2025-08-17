require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
console.log('Loading routes...');
const userRoutes = require('./routes/userRoutes');
console.log('User routes loaded successfully');
const pizzaRoutes = require('./routes/pizzaRoutes');
console.log('Pizza routes loaded successfully');
const orderRoutes = require('./routes/orderRoutes');
console.log('Order routes loaded successfully');
const paymentRoutes = require('./routes/paymentRoutes');
console.log('Payment routes loaded successfully');

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Vite default port
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`, req.body);
  next();
});

// API Routes
app.use('/api/users', userRoutes);
app.use('/api/pizzas', pizzaRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/payments', paymentRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Pizza Time API is running!',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
