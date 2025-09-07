const mongoose = require('mongoose');

// Simplified Business Schema for 1-hour interview
const businessSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    services: [String],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Business', businessSchema);
