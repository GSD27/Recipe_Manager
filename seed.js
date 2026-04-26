require('dotenv').config();
const mongoose = require('mongoose');
const Recipe = require('./models/Recipe');

const famousRecipes = [
  // ─── Gordon Ramsay ───
  {
    name: "Perfect Scrambled Eggs",
    chef: "Gordon Ramsay",
    isFamous: true,
    ingredients: ["3 eggs", "1 tbsp butter", "1 tbsp creme fraiche", "salt", "pepper", "chives"],
    steps: [
      "Crack eggs into a cold pan with butter",
      "Place on medium heat and stir continuously with a spatula",
      "Take off heat every 30 seconds to control cooking",
      "Add creme fraiche and season with salt and pepper",
      "Serve on toast garnished with chopped chives"
    ]
  },
  {
    name: "Beef Wellington",
    chef: "Gordon Ramsay",
    isFamous: true,
    ingredients: ["beef tenderloin", "puff pastry", "mushroom duxelles", "prosciutto", "egg yolk", "dijon mustard"],
    steps: [
      "Season beef tenderloin generously with salt and pepper",
      "Sear on all sides in a hot pan until browned, then let cool",
      "Brush the beef with dijon mustard evenly",
      "Lay prosciutto on cling film, spread mushroom duxelles on top",
      "Place beef at the edge and roll tightly, refrigerate for 30 minutes",
      "Wrap in puff pastry and brush with egg yolk",
      "Bake at 200°C for 25 minutes until golden brown",
      "Rest for 10 minutes before slicing and serving"
    ]
  },

  // ─── Sanjeev Kapoor ───
  {
    name: "Butter Chicken",
    chef: "Sanjeev Kapoor",
    isFamous: true,
    ingredients: ["500g chicken", "1 cup tomato puree", "1/2 cup cream", "2 tbsp butter", "1 tsp garam masala", "1 tsp kasuri methi", "1 tbsp ginger garlic paste", "salt"],
    steps: [
      "Marinate chicken with yogurt, chili powder, and ginger garlic paste for 1 hour",
      "Grill or pan fry chicken until slightly charred and cooked through",
      "Heat butter in a pan and sauté ginger garlic paste until golden",
      "Add tomato puree and cook on medium heat for 10 minutes until oil separates",
      "Add garam masala and salt, mix well",
      "Add grilled chicken pieces and simmer for 10 minutes",
      "Stir in cream and crushed kasuri methi",
      "Serve hot with naan or steamed rice"
    ]
  },
  {
    name: "Dal Makhani",
    chef: "Sanjeev Kapoor",
    isFamous: true,
    ingredients: ["1 cup black lentils", "1/4 cup kidney beans", "2 tbsp butter", "1 cup tomato puree", "1/2 cup cream", "1 tbsp ginger garlic paste", "1 tsp cumin", "salt"],
    steps: [
      "Soak black lentils and kidney beans overnight in water",
      "Pressure cook with salt and water for 6-8 whistles until soft",
      "Heat butter in a heavy pan and add cumin seeds",
      "Add ginger garlic paste and sauté until golden",
      "Add tomato puree and cook until oil separates from the masala",
      "Add cooked lentils and kidney beans, mix well",
      "Simmer on low heat for 30 minutes stirring occasionally",
      "Finish with cream, top with butter and serve with roti"
    ]
  },

  // ─── Jamie Oliver ───
  {
    name: "Spaghetti Aglio e Olio",
    chef: "Jamie Oliver",
    isFamous: true,
    ingredients: ["400g spaghetti", "6 cloves garlic", "1/2 cup olive oil", "1 tsp red chili flakes", "fresh parsley", "parmesan", "salt"],
    steps: [
      "Cook spaghetti in heavily salted boiling water until al dente",
      "Reserve 1 cup of pasta cooking water before draining",
      "Slice garlic thinly and fry in olive oil on low heat until golden",
      "Add chili flakes and a ladle of reserved pasta water",
      "Add drained spaghetti and toss well to coat",
      "Add more pasta water if needed for a silky sauce",
      "Garnish with chopped parsley and grated parmesan and serve"
    ]
  },
  {
    name: "Chicken Tikka Masala",
    chef: "Jamie Oliver",
    isFamous: true,
    ingredients: ["500g chicken breast", "1 cup yogurt", "2 tbsp tikka masala paste", "1 can chopped tomatoes", "1/2 cup cream", "1 onion", "3 cloves garlic", "1 inch ginger"],
    steps: [
      "Cut chicken into chunks and marinate in yogurt and tikka paste for 1 hour",
      "Grill or pan fry chicken on high heat until charred on edges",
      "Finely chop onion, garlic and ginger and sauté in oil until soft",
      "Add remaining tikka paste and cook for 2 minutes",
      "Add canned tomatoes and simmer for 15 minutes until thick",
      "Add grilled chicken and cream, stir well",
      "Simmer for 10 minutes and serve with basmati rice and naan"
    ]
  },

  // ─── Chef Damu ───
  {
    name: "Kara Kuzhambu",
    chef: "Chef Damu",
    isFamous: true,
    ingredients: ["15 shallots (peeled)", "2 tomatoes (chopped)", "lemon-sized tamarind (extract)", "2 tbsp oil", "1 tsp mustard seeds", "1 tsp sambar powder", "1/2 tsp turmeric powder", "curry leaves", "salt"],
    steps: [
      "Soak tamarind in warm water for 15 minutes and extract the juice",
      "Heat oil in a pan and add mustard seeds, let them splutter",
      "Add curry leaves and shallots, sauté until golden brown",
      "Add chopped tomatoes and cook until mushy and oil separates",
      "Pour tamarind extract and bring to a boil",
      "Add sambar powder, turmeric, and salt, mix well",
      "Boil on medium heat for 10-15 minutes until thick and aromatic",
      "Serve hot with steamed rice and papad"
    ]
  },
  {
    name: "Chicken Chettinad",
    chef: "Chef Damu",
    isFamous: true,
    ingredients: ["500g chicken", "2 onions (chopped)", "2 tomatoes (chopped)", "1 tbsp ginger-garlic paste", "2 tsp chili powder", "1 tsp pepper powder", "1 tsp coriander powder", "curry leaves", "oil", "salt"],
    steps: [
      "Heat oil in a heavy pan and sauté onions until golden brown",
      "Add ginger-garlic paste and cook for 2 minutes until raw smell goes",
      "Add chopped tomatoes and cook until mushy",
      "Add chili powder, coriander powder, pepper powder, and salt",
      "Mix well and cook the masala until oil separates",
      "Add chicken pieces and coat well with the masala",
      "Add 1/2 cup water, cover and cook on medium heat for 20 minutes",
      "Garnish with curry leaves and serve hot with rice or parotta"
    ]
  },
  {
    name: "Mutton Sukka",
    chef: "Chef Damu",
    isFamous: true,
    ingredients: ["500g mutton", "2 onions (sliced)", "1 tbsp ginger-garlic paste", "2 tsp chili powder", "1 tsp pepper powder", "1 tsp garam masala", "curry leaves", "oil", "salt"],
    steps: [
      "Pressure cook mutton with salt and turmeric for 5-6 whistles until tender",
      "Heat oil in a wide pan and sauté sliced onions until golden",
      "Add ginger-garlic paste and cook until raw smell disappears",
      "Add chili powder, pepper powder, and garam masala",
      "Add cooked mutton pieces along with the stock",
      "Roast on high heat stirring continuously until dry",
      "Add curry leaves and toss well",
      "Serve hot as a side dish with rice or roti"
    ]
  },
  {
    name: "Fish Fry",
    chef: "Chef Damu",
    isFamous: true,
    ingredients: ["4 fish pieces", "2 tsp chili powder", "1/2 tsp turmeric powder", "1 tsp ginger-garlic paste", "1 tbsp lemon juice", "salt", "oil for frying"],
    steps: [
      "Clean and wash fish pieces thoroughly",
      "Mix chili powder, turmeric, ginger-garlic paste, lemon juice, and salt into a paste",
      "Apply the marinade evenly on both sides of the fish",
      "Marinate for at least 20-30 minutes in the refrigerator",
      "Heat oil in a flat pan on medium-high heat",
      "Place fish pieces carefully and fry for 4-5 minutes on each side",
      "Cook until crispy and golden brown on both sides",
      "Drain on paper towel and serve hot with onion rings and lemon"
    ]
  },
  {
    name: "Egg Masala",
    chef: "Chef Damu",
    isFamous: true,
    ingredients: ["4 boiled eggs", "2 onions (finely chopped)", "2 tomatoes (chopped)", "1 tsp chili powder", "1/2 tsp garam masala", "1/2 tsp turmeric", "oil", "salt"],
    steps: [
      "Hard boil eggs for 10 minutes, peel and make slits on the surface",
      "Heat oil and shallow fry the boiled eggs until lightly golden, set aside",
      "In the same pan sauté onions until golden brown",
      "Add tomatoes and cook until soft and mushy",
      "Add chili powder, turmeric, garam masala, and salt",
      "Cook the masala until oil separates from the sides",
      "Add fried eggs and gently coat with the masala",
      "Simmer for 5 minutes and serve hot with rice or chapati"
    ]
  },

  // ─── Venkatesh Bhat ───
  {
    name: "Veg Kurma",
    chef: "Venkatesh Bhat",
    isFamous: true,
    ingredients: ["2 cups mixed vegetables (carrot, beans, potato, peas)", "1 onion (chopped)", "1 tomato (chopped)", "2 tbsp coconut paste", "1 tsp ginger-garlic paste", "1 tsp garam masala", "oil", "salt"],
    steps: [
      "Heat oil and sauté onions until translucent",
      "Add ginger-garlic paste and cook for 2 minutes",
      "Add tomatoes and cook until soft",
      "Add mixed vegetables and stir well",
      "Add coconut paste and 1 cup water, mix well",
      "Add garam masala and salt",
      "Cover and cook on medium heat until vegetables are tender",
      "Serve hot with chapati, parotta, or rice"
    ]
  },
  {
    name: "Hotel Sambar",
    chef: "Venkatesh Bhat",
    isFamous: true,
    ingredients: ["1/2 cup toor dal", "lemon-sized tamarind (extract)", "2 tbsp sambar powder", "1 cup mixed vegetables", "1 tsp mustard seeds", "curry leaves", "2 dried red chilies", "oil", "salt"],
    steps: [
      "Pressure cook toor dal with turmeric until completely soft and mushy",
      "Soak tamarind and extract thick juice",
      "Boil tamarind water with vegetables until half cooked",
      "Add sambar powder and salt, boil for 5 minutes",
      "Add mashed dal and mix well, simmer for 10 minutes",
      "Heat oil in a small pan and add mustard seeds, let them splutter",
      "Add dried red chilies and curry leaves for tempering",
      "Pour tempering over sambar and serve hot with idli or rice"
    ]
  },
  {
    name: "Gobi 65",
    chef: "Venkatesh Bhat",
    isFamous: true,
    ingredients: ["1 cup cauliflower florets", "2 tbsp cornflour", "2 tbsp all-purpose flour", "2 tsp chili powder", "1/2 tsp ginger-garlic paste", "salt", "oil for deep frying"],
    steps: [
      "Blanch cauliflower florets in hot salted water for 3 minutes, drain and pat dry",
      "Mix cornflour, all-purpose flour, chili powder, ginger-garlic paste, and salt",
      "Add water gradually to make a thick batter",
      "Coat cauliflower florets evenly in the batter",
      "Heat oil in a deep pan to 180°C",
      "Deep fry florets in batches until golden and crispy",
      "Drain on paper towel",
      "Serve hot garnished with onion rings and lemon wedges"
    ]
  },
  {
    name: "Paneer Butter Masala",
    chef: "Venkatesh Bhat",
    isFamous: true,
    ingredients: ["200g paneer (cubed)", "1 cup tomato puree", "2 tbsp butter", "1/2 cup cream", "1 tsp ginger-garlic paste", "1 tsp chili powder", "1/2 tsp garam masala", "salt"],
    steps: [
      "Heat butter in a pan and sauté ginger-garlic paste until golden",
      "Add tomato puree and cook on medium heat for 8-10 minutes",
      "Add chili powder, garam masala, and salt, mix well",
      "Cook until butter separates from the masala",
      "Add paneer cubes and gently mix to coat",
      "Pour in cream and stir well",
      "Simmer for 5 minutes on low heat",
      "Garnish with cream and serve hot with naan or roti"
    ]
  },
  {
    name: "Fried Rice",
    chef: "Venkatesh Bhat",
    isFamous: true,
    ingredients: ["2 cups cooked rice (cooled)", "1 cup mixed vegetables (carrot, beans, peas, corn)", "2 tbsp soy sauce", "1 tsp pepper powder", "2 tbsp oil", "spring onions", "salt"],
    steps: [
      "Cook rice and spread on a plate to cool completely",
      "Heat oil in a wok on high flame",
      "Add vegetables and stir fry on high heat for 3-4 minutes",
      "Add cooled rice and toss well on high flame",
      "Add soy sauce, pepper powder, and salt",
      "Stir fry continuously for 3-4 minutes until well combined",
      "Garnish with chopped spring onions and serve hot"
    ]
  },

  // ─── Revathy Shanmugam ───
  {
    name: "Lemon Rice",
    chef: "Revathy Shanmugam",
    isFamous: true,
    ingredients: ["2 cups cooked rice", "3 tbsp lemon juice", "1 tsp mustard seeds", "2 tbsp peanuts", "curry leaves", "2 dried red chilies", "1/2 tsp turmeric", "oil", "salt"],
    steps: [
      "Cook rice and spread to cool, ensure grains are separate",
      "Heat oil in a pan and add mustard seeds, let them splutter",
      "Add peanuts and roast until golden",
      "Add dried red chilies and curry leaves",
      "Add turmeric powder and mix",
      "Add cooled rice and salt, mix gently without breaking grains",
      "Add lemon juice and toss well to combine",
      "Serve at room temperature with papad and pickle"
    ]
  },
  {
    name: "Rava Kesari",
    chef: "Revathy Shanmugam",
    isFamous: true,
    ingredients: ["1 cup rava (sooji)", "1 cup sugar", "2 cups water", "2 tbsp ghee", "cashews", "raisins", "food color (optional)"],
    steps: [
      "Heat 1 tbsp ghee in a pan and roast cashews and raisins until golden, set aside",
      "In the same pan add remaining ghee and roast rava on medium heat until aromatic",
      "Boil water separately and add slowly to roasted rava while stirring",
      "Stir continuously to avoid lumps forming",
      "Add sugar and mix well, the mixture will loosen then thicken",
      "Add food color if using and mix",
      "Add remaining ghee and roasted nuts",
      "Cook until the mixture leaves the sides of the pan and serve hot"
    ]
  },
  {
    name: "Coconut Chutney",
    chef: "Revathy Shanmugam",
    isFamous: true,
    ingredients: ["1 cup fresh coconut (grated)", "2 green chilies", "1 inch ginger", "1 tsp mustard seeds", "1 dried red chili", "curry leaves", "oil", "salt"],
    steps: [
      "Grind grated coconut, green chilies, ginger, and salt with a little water",
      "Grind to a smooth paste and transfer to a bowl",
      "Heat oil in a small pan for tempering",
      "Add mustard seeds and let them splutter",
      "Add dried red chili and curry leaves",
      "Pour the tempering over the chutney",
      "Mix well and serve with idli, dosa, or vada"
    ]
  },
  {
    name: "Idli",
    chef: "Revathy Shanmugam",
    isFamous: true,
    ingredients: ["2 cups idli rice", "1 cup urad dal", "1/2 tsp fenugreek seeds", "salt"],
    steps: [
      "Soak rice and fenugreek seeds together for 6 hours",
      "Soak urad dal separately for 4 hours",
      "Grind urad dal first to a smooth fluffy batter",
      "Grind rice to a slightly coarse batter",
      "Mix both batters together with salt",
      "Ferment overnight or for 8-10 hours in a warm place",
      "Grease idli plates and pour batter into each mould",
      "Steam for 10-12 minutes until a toothpick comes out clean",
      "Serve hot with sambar and coconut chutney"
    ]
  },
  {
    name: "Pongal",
    chef: "Revathy Shanmugam",
    isFamous: true,
    ingredients: ["1 cup rice", "1/2 cup moong dal", "1 tsp pepper corns", "1 tsp cumin seeds", "2 tbsp ghee", "cashews", "curry leaves", "ginger", "salt"],
    steps: [
      "Dry roast moong dal until light golden and aromatic",
      "Wash rice and roasted dal together",
      "Pressure cook with 4 cups water and salt for 4-5 whistles until mushy",
      "Heat ghee in a pan and fry cashews until golden",
      "Add pepper corns, cumin seeds, curry leaves, and grated ginger",
      "Pour the tempering over the cooked rice and dal",
      "Mix well adding more ghee if needed",
      "Serve hot with sambar, coconut chutney, and vada"
    ]
  },

  // ─── K. Damodharan ───
  {
    name: "Prawn Thokku",
    chef: "K. Damodharan",
    isFamous: true,
    ingredients: ["300g prawns (cleaned)", "1 onion (finely chopped)", "2 tomatoes (chopped)", "2 tsp chili powder", "1/2 tsp turmeric", "1 tsp ginger-garlic paste", "oil", "salt"],
    steps: [
      "Clean and devein prawns, marinate with turmeric and salt for 10 minutes",
      "Heat oil in a pan and sauté onions until golden brown",
      "Add ginger-garlic paste and cook for 2 minutes",
      "Add tomatoes and cook until completely mushy",
      "Add chili powder and salt, cook until oil separates",
      "Add marinated prawns and mix well",
      "Cook on medium heat for 8-10 minutes stirring occasionally",
      "Cook until the gravy is thick and dry, serve hot with rice"
    ]
  },
  {
    name: "Fish Curry",
    chef: "K. Damodharan",
    isFamous: true,
    ingredients: ["500g fish pieces", "lemon-sized tamarind (extract)", "2 tsp chili powder", "1 tsp coriander powder", "1/2 tsp turmeric", "1 tsp mustard seeds", "curry leaves", "oil", "salt"],
    steps: [
      "Clean fish pieces and marinate with turmeric and salt",
      "Soak tamarind and extract thick juice",
      "Heat oil and add mustard seeds, let them splutter",
      "Add curry leaves and sauté for 30 seconds",
      "Add chili powder, coriander powder, and turmeric to the oil",
      "Pour tamarind extract and bring to a boil",
      "Add fish pieces carefully and cook on medium heat",
      "Simmer for 10-12 minutes until fish is cooked and gravy thickens",
      "Serve hot with steamed rice"
    ]
  },
  {
    name: "Chicken Gravy",
    chef: "K. Damodharan",
    isFamous: true,
    ingredients: ["500g chicken", "2 onions (chopped)", "2 tomatoes (chopped)", "1 tbsp ginger-garlic paste", "2 tsp chili powder", "1 tsp garam masala", "oil", "salt"],
    steps: [
      "Heat oil in a pressure cooker and sauté onions until golden",
      "Add ginger-garlic paste and cook until raw smell goes",
      "Add tomatoes and cook until soft and mushy",
      "Add chili powder, garam masala, and salt",
      "Cook the masala until oil separates",
      "Add chicken pieces and mix well to coat with masala",
      "Add 1 cup water and pressure cook for 3-4 whistles",
      "Simmer for 5 minutes to thicken gravy and serve with rice or roti"
    ]
  },
  {
    name: "Egg Curry",
    chef: "K. Damodharan",
    isFamous: true,
    ingredients: ["4 boiled eggs", "2 onions (chopped)", "2 tomatoes (chopped)", "1 tsp chili powder", "1/2 tsp garam masala", "1/2 tsp turmeric", "oil", "salt"],
    steps: [
      "Hard boil eggs, peel and make shallow cuts on the surface",
      "Heat oil and shallow fry eggs until lightly golden, set aside",
      "In the same oil sauté onions until golden brown",
      "Add tomatoes and cook until completely soft",
      "Add chili powder, turmeric, garam masala, and salt",
      "Cook masala until oil separates from the sides",
      "Add 1/2 cup water and bring to a boil",
      "Add fried eggs and simmer for 5 minutes, serve hot with rice"
    ]
  },
  {
    name: "Crab Masala",
    chef: "K. Damodharan",
    isFamous: true,
    ingredients: ["2 crabs (cleaned and cut)", "2 onions (chopped)", "2 tomatoes (chopped)", "1 tbsp ginger-garlic paste", "2 tsp chili powder", "1 tsp pepper powder", "1 tsp garam masala", "oil", "salt"],
    steps: [
      "Clean crabs thoroughly and marinate with turmeric and salt",
      "Heat oil in a wide pan and sauté onions until golden brown",
      "Add ginger-garlic paste and cook for 2 minutes",
      "Add tomatoes and cook until mushy and oil separates",
      "Add chili powder, pepper powder, garam masala, and salt",
      "Cook the masala on medium heat for 5 minutes",
      "Add crab pieces and mix well to coat with masala",
      "Cover and cook for 15-20 minutes until crab is fully cooked",
      "Serve hot with rice or parotta"
    ]
  },

  // ─── Uma Raghuraman ───
  {
    name: "Curd Rice",
    chef: "Uma Raghuraman",
    isFamous: true,
    ingredients: ["2 cups cooked rice", "1 cup curd (yogurt)", "1 tsp mustard seeds", "1 tsp urad dal", "2 dried red chilies", "curry leaves", "grated ginger", "oil", "salt"],
    steps: [
      "Cook rice until soft and slightly mushy, let it cool a little",
      "Mash the rice gently with a spoon",
      "Add curd and salt, mix well until creamy",
      "Heat oil in a small pan for tempering",
      "Add mustard seeds and urad dal, let them splutter",
      "Add dried red chilies, curry leaves, and grated ginger",
      "Pour tempering over the curd rice and mix",
      "Serve at room temperature with pickle and papad"
    ]
  },
  {
    name: "Tomato Rasam",
    chef: "Uma Raghuraman",
    isFamous: true,
    ingredients: ["3 tomatoes (chopped)", "small piece tamarind", "1 tsp pepper powder", "1 tsp cumin seeds", "1 tsp mustard seeds", "curry leaves", "2 dried red chilies", "oil", "salt"],
    steps: [
      "Boil tomatoes with tamarind and 2 cups water until soft",
      "Mash and strain the tomato tamarind mixture",
      "Add pepper powder and salt to the strained liquid",
      "Bring to a boil and simmer for 5 minutes",
      "Heat oil in a small pan and add mustard seeds",
      "Add cumin seeds, dried red chilies, and curry leaves",
      "Pour tempering into the rasam",
      "Serve hot as a soup or with steamed rice"
    ]
  },
  {
    name: "Potato Fry",
    chef: "Uma Raghuraman",
    isFamous: true,
    ingredients: ["3 potatoes (cubed)", "1 tsp chili powder", "1/2 tsp turmeric", "1/2 tsp cumin seeds", "curry leaves", "oil", "salt"],
    steps: [
      "Peel and cut potatoes into small even cubes",
      "Heat oil in a pan and add cumin seeds, let them splutter",
      "Add curry leaves and sauté for 30 seconds",
      "Add potato cubes and mix well",
      "Add chili powder, turmeric, and salt",
      "Spread evenly and cook on medium heat without stirring for 5 minutes",
      "Flip and cook the other side until crispy and golden",
      "Serve hot as a side dish with rice and sambar"
    ]
  },
  {
    name: "Upma",
    chef: "Uma Raghuraman",
    isFamous: true,
    ingredients: ["1 cup rava (sooji)", "1 onion (chopped)", "2 cups water", "1 tsp mustard seeds", "1 tsp urad dal", "2 green chilies", "curry leaves", "oil", "salt"],
    steps: [
      "Dry roast rava in a pan until light golden and aromatic, set aside",
      "Heat oil in the same pan and add mustard seeds and urad dal",
      "Add green chilies and curry leaves, sauté for 30 seconds",
      "Add onions and cook until translucent",
      "Add 2 cups water and salt, bring to a boil",
      "Slowly add roasted rava while stirring continuously",
      "Reduce heat and cook covered for 3-4 minutes",
      "Fluff with a fork and serve hot with coconut chutney"
    ]
  },
  {
    name: "Vegetable Poriyal",
    chef: "Uma Raghuraman",
    isFamous: true,
    ingredients: ["2 cups mixed vegetables (beans, carrot, cabbage)", "3 tbsp grated coconut", "1 tsp mustard seeds", "1 tsp urad dal", "2 dried red chilies", "curry leaves", "oil", "salt"],
    steps: [
      "Chop all vegetables into small uniform pieces",
      "Heat oil in a pan and add mustard seeds and urad dal",
      "Add dried red chilies and curry leaves, sauté for 30 seconds",
      "Add chopped vegetables and mix well",
      "Add salt and sprinkle 2 tbsp water",
      "Cover and cook on medium heat for 8-10 minutes until tender",
      "Add grated coconut and toss well",
      "Serve hot as a side dish with rice and sambar"
    ]
  }
];

mongoose.connect(process.env.MONGO_URI).then(async () => {
  await Recipe.deleteMany({ isFamous: true });
  const recipesWithCreatedBy = famousRecipes.map((r) => ({ ...r, createdBy: 'admin' }));
  await Recipe.insertMany(recipesWithCreatedBy);
  console.log(`✅ ${famousRecipes.length} famous recipes inserted successfully`);
  mongoose.disconnect();
}).catch((err) => {
  console.log('❌ Error:', err.message);
  mongoose.disconnect();
});
