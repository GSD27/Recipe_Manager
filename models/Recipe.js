const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Recipe name is required'],
    trim: true
  },
  ingredients: {
    type: [String],
    required: [true, 'Ingredients are required'],
    validate: [(arr) => arr.length > 0, 'At least one ingredient is required']
  },
  steps: {
    type: [String],
    required: [true, 'Steps are required'],
    validate: [(arr) => arr.length > 0, 'At least one step is required']
  },
  chef: {
    type: String,
    trim: true,
    default: ''
  },
  isFamous: {
    type: Boolean,
    default: false
  },
  createdBy: {
    type: String,
    required: [true, 'createdBy is required'],
    trim: true
  },
  isPublished: {
    type: Boolean,
    default: false
  },
  likes: {
    type: Number,
    default: 0
  },
  likedBy: {
    type: [String],
    default: []
  },
  savedBy: {
    type: [String],
    default: []
  },
  isVeg: {
    type: Boolean,
    default: true
  },
  category: {
    type: String,
    enum: ['Breakfast', 'Starters', 'Main Course', 'Breads', 'Rice & Biryani', 'Desserts', 'Drinks', 'Snacks'],
    default: 'Main Course'
  }
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);
