const express = require('express');
const router = express.Router();
const { addRecipe, searchRecipes, getSuggestions, getFamousRecipes, getRecipesByChef, publishRecipe, getPublicRecipes, getMyRecipes, deleteRecipe, editRecipe, likeRecipe, saveRecipe, getSavedRecipes } = require('../controllers/recipeController');
const protect = require('../middleware/authMiddleware');

router.post('/add', protect, addRecipe);
router.post('/search', searchRecipes);
router.get('/suggestions', getSuggestions);
router.get('/famous', getFamousRecipes);
router.get('/public', getPublicRecipes);
router.get('/my', protect, getMyRecipes);
router.get('/saved', protect, getSavedRecipes);
router.get('/chef/:name', getRecipesByChef);
router.put('/publish/:id', protect, publishRecipe);
router.put('/edit/:id', protect, editRecipe);
router.post('/like/:id', protect, likeRecipe);
router.post('/save/:id', protect, saveRecipe);
router.delete('/delete/:id', protect, deleteRecipe);

module.exports = router;
