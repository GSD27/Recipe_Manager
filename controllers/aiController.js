const axios = require('axios');

const REGIONS = [
  'Tamil Nadu (South Indian)',
  'Kerala (South Indian)',
  'Andhra Pradesh (South Indian)',
  'Karnataka (South Indian)',
  'Maharashtra',
  'Gujarati',
  'Rajasthani',
  'Punjabi (North Indian)',
  'Bengali',
  'Odia',
  'Goan',
  'Kashmiri'
];

const generateRecipe = async (req, res) => {
  try {
    const { ingredients, attempt = 1 } = req.body;

    if (!ingredients || ingredients.length === 0)
      return res.status(400).json({ message: 'Ingredients are required' });

    const region = REGIONS[(attempt - 1) % REGIONS.length];

    const prompt = `Generate an authentic ${region} recipe using some or all of these ingredients: ${ingredients.join(', ')}.
The dish MUST be a traditional ${region} dish. Do NOT suggest Gulab Jamun or generic North Indian dishes.
Use region-specific spices, cooking techniques, and flavor profiles typical of ${region} cuisine.
Return in JSON format:
{
  "name": "",
  "ingredients": [],
  "steps": [],
  "cookingTime": ""
}

Return ONLY valid JSON. Do not include any explanation.`;

    const groqKey = process.env.GROQ_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    const apiKey = groqKey || openaiKey;
    if (!apiKey) {
      return res.status(500).json({
        message: 'Missing AI API key. Set GROQ_API_KEY (preferred) in environment variables.'
      });
    }

    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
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
    console.error('AI Error:', err.response?.data || err.message);
    res.status(500).json({ message: `AI generation failed: ${message}` });
  }
};

module.exports = { generateRecipe };
