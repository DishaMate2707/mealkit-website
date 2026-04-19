const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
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
    type: Number,
    required: true,
    min: 0
  },
  category: {
    type: String,
    enum: ['vegetarian', 'non-vegetarian', 'vegan'],
    required: true
  },
  cookTime: {
    type: String,
    required: true,
    default: '20 mins'
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'easy'
  },
  image: {
    type: String,
    default: 'default-meal.jpg'
  },
  ingredients: [
    {
      name: String,
      quantity: String,
      unit: String
    }
  ],
  spiceMix: {
    type: String,
    default: 'Included'
  },
  recipeSteps: [
    {
      step: Number,
      instruction: String
    }
  ],
  serves: {
    type: Number,
    default: 2
  },
  nutritionInfo: {
    calories: String,
    protein: String,
    fat: String,
    carbs: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Product', productSchema);
