const Recipe = require('../models/recipeModel');

const createRecip = async (request, response) => {
  const title = request.body.title;
  const description = request.body.description;
  const difficulty = request.body.difficulty;
  const prepTime = request.body.prepTime;
  const ingredients = request.body.ingredients;

  if (!title || !description || !difficulty || !prepTime || !ingredients) {
    return response.status(400).json({
      message:
        'Title, description, difficulty, prepTime et ingredients sont obligatoires',
      error: true,
    });
  }

  try {
    const newRecipe = new Recipe({
      title,
      description,
      difficulty,
      prepTime,
      ingredients,
    });

    await newRecipe.save();

    response
      .status(201)
      .json({ message: 'Recette créée', result: newRecipe });
  } catch (error) {
    response.status(500).json({ message: 'Erreur serveur', error: true });
  }
};

const findAll = async (request, response) => {
  try {
    const recipes = await Recipe.find().populate('ingredients.ingredient');

    response
      .status(200)
      .json({ message: 'Recettes récupérées', results: recipes });
  } catch (error) {
    response.status(500).json({ message: 'Erreur serveur', error: true });
  }
};

const findOneById = async (request, response) => {
  const id = request.params.id;

  try {
    const recipe = await Recipe.findOne({ _id: id }).populate(
      'ingredients.ingredient'
    );

    if (!recipe) {
      return response
        .status(404)
        .json({ message: 'Recette non trouvée', error: true });
    }

    response
      .status(200)
      .json({ message: 'Recette récupérée', result: recipe });
  } catch (error) {
    response.status(500).json({ message: 'Erreur serveur', error: true });
  }
};

module.exports = {
  createRecip,
  findAll,
  findOneById,
};