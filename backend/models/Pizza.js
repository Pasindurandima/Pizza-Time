const mongoose = require('mongoose');

const pizzaSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  price: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Classic', 'Meat Lovers', 'Vegetarian', 'Gourmet', 'Specialty']
  },
  image: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  ingredients: [{
    type: String
  }],
  sizes: [{
    size: {
      type: String,
      enum: ['Small', 'Medium', 'Large', 'Extra Large']
    },
    price: String
  }],
  available: {
    type: Boolean,
    default: true
  },
  featured: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Pizza', pizzaSchema);