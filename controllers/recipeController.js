const Recipe = require('../models/Recipe');

const addRecipe = async (req, res) => {
  try {
    const { name, ingredients, steps, isVeg, category } = req.body;

    if (!name || !ingredients || !steps)
      return res.status(400).json({ message: 'name, ingredients and steps are required' });

    const recipe = await Recipe.create({
      name,
      ingredients,
      steps,
      isVeg: isVeg !== undefined ? isVeg : true,
      category: category || 'Main Course',
      createdBy: req.user.username,
      isPublished: false
    });

    res.status(201).json(recipe);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const searchRecipes = async (req, res) => {
  const { ingredients } = req.body;

  if (!ingredients || ingredients.length === 0)
    return res.status(400).json({ message: 'Ingredients are required' });

  const input = ingredients.map((i) => i.toLowerCase().trim());
  const recipes = await Recipe.find();

  const matched = recipes.filter((recipe) => {
    const recipeIngredients = recipe.ingredients.map((i) => i.toLowerCase().trim());
    const matchCount = input.filter((i) => recipeIngredients.some((r) => r.includes(i) || i.includes(r))).length;
    return matchCount > 0 && matchCount / input.length >= 0.6;
  });

  res.json(matched);
};

const getSuggestions = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim().length < 2)
      return res.json([]);

    const recipes = await Recipe.find(
      { ingredients: { $regex: q, $options: 'i' } },
      { ingredients: 1 }
    );

    const all = recipes.flatMap((r) => r.ingredients);
    const unique = [...new Set(all.map((i) => i.toLowerCase().trim()))]
      .filter((i) => i.includes(q.toLowerCase().trim()))
      .slice(0, 5);

    res.json(unique);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getFamousRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ isFamous: true });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getRecipesByChef = async (req, res) => {
  try {
    const recipes = await Recipe.find({ chef: { $regex: req.params.name, $options: 'i' } });
    if (recipes.length === 0)
      return res.status(404).json({ message: 'No recipes found for this chef' });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const publishRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { isPublished: true },
      { new: true }
    );
    if (!recipe)
      return res.status(404).json({ message: 'Recipe not found' });
    res.json(recipe);
  } catch (err) {
    const isInvalidId = err.name === 'CastError';
    res.status(isInvalidId ? 400 : 500).json({ message: isInvalidId ? 'Invalid recipe ID' : err.message });
  }
};

const getPublicRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ isPublished: true });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getMyRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ createdBy: req.user.username });
    if (recipes.length === 0)
      return res.status(404).json({ message: 'No recipes found' });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);
    if (!recipe)
      return res.status(404).json({ message: 'Recipe not found' });
    res.json({ message: 'Recipe deleted successfully' });
  } catch (err) {
    const isInvalidId = err.name === 'CastError';
    res.status(isInvalidId ? 400 : 500).json({ message: isInvalidId ? 'Invalid recipe ID' : err.message });
  }
};

const editRecipe = async (req, res) => {
  try {
    const { name, ingredients, steps } = req.body;
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      { name, ingredients, steps },
      { new: true, runValidators: true }
    );
    if (!recipe)
      return res.status(404).json({ message: 'Recipe not found' });
    res.json(recipe);
  } catch (err) {
    const isInvalidId = err.name === 'CastError';
    res.status(isInvalidId ? 400 : 500).json({ message: isInvalidId ? 'Invalid recipe ID' : err.message });
  }
};

const likeRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    const username = req.user.username;
    const alreadyLiked = recipe.likedBy.includes(username);
    if (alreadyLiked) {
      recipe.likedBy = recipe.likedBy.filter((u) => u !== username);
      recipe.likes = Math.max(0, recipe.likes - 1);
    } else {
      recipe.likedBy.push(username);
      recipe.likes += 1;
    }
    await recipe.save();
    res.json({ likes: recipe.likes, liked: !alreadyLiked });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const saveRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
    const username = req.user.username;
    const alreadySaved = recipe.savedBy.includes(username);
    if (alreadySaved) {
      recipe.savedBy = recipe.savedBy.filter((u) => u !== username);
    } else {
      recipe.savedBy.push(username);
    }
    await recipe.save();
    res.json({ saved: !alreadySaved });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getSavedRecipes = async (req, res) => {
  try {
    const recipes = await Recipe.find({ savedBy: req.user.username });
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addRecipe, searchRecipes, getSuggestions, getFamousRecipes, getRecipesByChef, publishRecipe, getPublicRecipes, getMyRecipes, deleteRecipe, editRecipe, likeRecipe, saveRecipe, getSavedRecipes };
