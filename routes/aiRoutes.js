const express = require('express');
const router = express.Router();
const { generateRecipe } = require('../controllers/aiController');

router.post('/generate-recipe', generateRecipe);

module.exports = router;
