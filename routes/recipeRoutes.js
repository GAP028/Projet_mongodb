const express = require('express');
const {
  createRecipe,
  findAll,
  findOneById,
} = require('../controllers/recipeController');

const recipeRouter = express.Router();

recipeRouter.post('/', createRecipe);

recipeRouter.get('/', findAll);

recipeRouter.get('/:id', findOneById);

module.exports = recipeRouter;