const axios = require('axios');

const generateRecipe = async (req, res) => {
  try {
    const { ingredients, attempt = 1 } = req.body;

    if (!ingredients || ingredients.length === 0)
      return res.status(400).json({ message: 'Ingredients are required' });

    const variationNote = attempt > 1 ? `This is attempt #${attempt}, so suggest a completely different Indian recipe style or region (e.g. South Indian, North Indian, Bengali, Gujarati) than before.` : '';

    const prompt = `Generate a creative Indian recipe using these ingredients: ${ingredients.join(', ')}
${variationNote}
The recipe must be an authentic Indian dish with Indian spices and cooking style.
Return in JSON format:
{
  "name": "",
  "ingredients": [],
  "steps": [],
  "cookingTime": ""
}

Return ONLY valid JSON. Do not include any explanation.`;

    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const text = response.data.choices[0].message.content.trim();

    let recipe;
    try {
      const cleaned = text.replace(/```json|```/g, '').trim();
      recipe = JSON.parse(cleaned);
    } catch {
      return res.status(500).json({ message: 'AI returned invalid JSON', raw: text });
    }

    res.json(recipe);
  } catch (err) {
    const message = err.response?.data?.error?.message || err.message;
    res.status(500).json({ message: `AI generation failed: ${message}` });
  }
};

module.exports = { generateRecipe };
