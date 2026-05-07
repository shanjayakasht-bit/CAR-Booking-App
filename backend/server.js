import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import morgan from 'morgan';

// Routes imports
import authRoutes from './routes/auth.js';
import vehicleRoutes from './routes/vehicles.js';
import bookingRoutes from './routes/bookings.js';

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
  res.send('Naga Travels API is running...');
});

// Error Handler
app.use((err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode).json({
    message: err.message,
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
});

const PORT = process.env.PORT || 5000;

// Connect to DB and Start Server
// Note: Replace with your MongoDB URI in .env
const startServer = async () => {
  try {
    if (process.env.MONGO_URI && !process.env.MONGO_URI.includes('user:password')) {
      await mongoose.connect(process.env.MONGO_URI);
      console.log('MongoDB Connected');
    } else {
      console.log('Skipping MongoDB connection - Please provide a valid MONGO_URI in .env');
    }
    
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Frontend should connect to http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error(`Database Error: ${error.message}`);
    console.log('Starting server without database...');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} (Standalone Mode)`);
    });
  }
};

startServer();
