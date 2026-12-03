const knex = require("../database/knex");
const AppError = require("../utils/AppError");
const {
  requireString,
  optionalString,
  requireNumber,
  requireId,
  requireStringArray,
} = require("../utils/validation");
const { findDishWithIngredients, searchDishes } = require("../repositories/dishes");
const DiskStorage = require("../providers/DiskStorage");

// Regras usadas tanto na criação quanto na edição de um prato.
async function validateDish(body) {
  const dish = {
    name: requireString(body.name, "Nome", { min: 2, max: 60 }),
    description: optionalString(body.description, "Descrição", { max: 300 }),
    price: requireNumber(body.price, "Preço", { min: 0.01, max: 9999.99 }),
    category_id: requireId(body.category_id, "Id da categoria"),
    ingredients: requireStringArray(body.ingredients, "Ingredientes", {
      minItems: 1,
      maxItems: 20,
      maxLength: 40,
    }),
  };

  const category = await knex("category").where({ id: dish.category_id }).first();

  if (!category) {
    throw new AppError("Categoria inválida.", 400);
  }

  return dish;
}

class DishesController {
  async create(request, response) {
  if (!request.file) {
    throw new AppError("Envie a foto do prato.", 400);
  }

  const { name, description, price, ingredients, category_id } = await validateDish(request.body);
  const user_id = request.user.id;
  const photoFilename = request.file.filename;

  const user = await knex("users").where({ id: user_id }).first();

  if (user.role !== "admin") {
    throw new AppError("Apenas administradores podem cadastrar pratos.", 403);
  }

  // Prato e ingredientes entram juntos ou não entram. Se a transação falhar,
  // a foto ainda está em tmp/ e o handler de erro do server.js a apaga.
  await knex.transaction(async trx => {
    const [dish_id] = await trx("dishes").insert({
      name,
      description,
      price,
      category_id,
      user_id,
      photo: photoFilename,
    });

    await trx("ingredients").insert(
      ingredients.map(name => ({ dishes_id: dish_id, name, user_id }))
    );
  });

  // Só depois do banco confirmar, a foto vai para a pasta servida em /files.
  await new DiskStorage().saveFile(photoFilename);

  return response.status(201).json();
  }


  async update(request, response) {
    const id = requireId(request.params.id, "Id do prato");
    const { name, description, price, category_id, ingredients } = await validateDish(request.body);
    const user_id = request.user.id;

    const user = await knex("users").where({ id: user_id }).first();

    if (user.role !== "admin") {
      throw new AppError("Apenas administradores podem editar pratos.", 403);
    }

    const dish = await knex("dishes").where({ id }).first();

    if (!dish) {
      throw new AppError("Prato não encontrado.", 404);
    }

    // Prato e ingredientes mudam juntos: se algo falhar, nada fica meio editado.
    await knex.transaction(async trx => {
      await trx("dishes").where({ id }).update({
        name,
        description,
        price,
        category_id,
        updated_at: trx.fn.now(),
      });

      await trx("ingredients").where({ dishes_id: id }).del();

      await trx("ingredients").insert(
        ingredients.map(name => ({ name, dishes_id: id, user_id }))
      );
    });

    return response.json("Prato atualizado com sucesso!");
  }

  async indexAll(request, response) {
    const search = optionalString(request.query.search, "Busca", { max: 60 });

    const dishes = await searchDishes(search);

    return response.json(dishes);
  }

  async indexOne(request, response) {
    const id = requireId(request.params.id, "Id do prato");

    const dish = await findDishWithIngredients(id);

    if (!dish) {
      throw new AppError("Prato não encontrado.", 404);
    }

    return response.json(dish);
  }

  async delete(request, response) {
    const id = requireId(request.params.id, "Id do prato");
    const user_id = request.user.id;

    const user = await knex("users").where({ id: user_id }).first();

    if (user.role !== "admin") {
      throw new AppError("Apenas administradores podem excluir pratos.", 403);
    }

    const dish = await knex("dishes").where({ id }).first();

    if (!dish) {
      throw new AppError("Prato nao encontrado.", 404);
    }

    // Os ingredientes saem junto (ON DELETE CASCADE). A foto sai depois do banco.
    await knex("dishes").where({ id }).delete();
    await new DiskStorage().deleteFile(dish.photo);

    return response.json("Prato excluido com sucesso.");
  }
}

module.exports = DishesController;