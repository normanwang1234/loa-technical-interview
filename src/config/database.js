const mongoose = require('mongoose');
const Business = require('../models/Business');

// MongoDB connection configuration
const connectDB = async () => {
  try {
    const mongoURI =
      process.env.MONGODB_URI ||
      'mongodb://localhost:27017/ai_content_generator';

    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`🍃 MongoDB Connected: ${conn.connection.host}`);

    // Initialize sample data
    await initializeSampleData();

    // Handle connection events
    mongoose.connection.on('error', err => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.log('MongoDB disconnected');
    });

    // Graceful shutdown
    process.on('SIGINT', async () => {
      await mongoose.connection.close();
      console.log('MongoDB connection closed through app termination');
      process.exit(0);
    });
  } catch (error) {
    console.error('Error connecting to MongoDB:', error.message);
    process.exit(1);
  }
};

// Initialize sample data for 1-hour interview
const initializeSampleData = async () => {
  try {
    // Check if data already exists
    const businessCount = await Business.countDocuments();

    if (businessCount === 0) {
      const businesses = [
        {
          name: 'ABC Plumbing Co',
          city: 'Austin',
          state: 'Texas',
          services: [
            'Pipe Repair',
            'Drain Cleaning',
            'Water Heater Installation',
          ],
        },
        {
          name: 'XYZ Electric',
          city: 'Denver',
          state: 'Colorado',
          services: [
            'Electrical Wiring',
            'Panel Upgrades',
            'Light Installation',
          ],
        },
      ];

      await Business.insertMany(businesses);
      console.log('✅ Sample businesses created');
    }
  } catch (error) {
    console.error('Error initializing sample data:', error.message);
  }
};

module.exports = connectDB;
