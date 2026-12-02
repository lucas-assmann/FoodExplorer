const knex = require("../database/knex");
const AppError = require("../utils/AppError");
const {
  requireString,
  optionalString,
  requireNumber,
  requireId,
  requireStringArray,
} = require("../utils/validation");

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

  const [dish_id] = await knex("dishes").insert({
    name,
    description,
    price,
    category_id,
    user_id,
    photo: photoFilename,
  });

  const ingredientsInsert = ingredients.map(name => ({
    dishes_id: dish_id,
    name,
    user_id,
  }));

  await knex("ingredients").insert(ingredientsInsert);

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

    await knex("dishes").where({ id }).update({
      name,
      description,
      price,
      category_id
    });

    await knex("ingredients").where({ dishes_id: id }).del();

    const ingredientsInsert = ingredients.map(name => ({
      name,
      dishes_id: id,
      user_id
    }));

    await knex("ingredients").insert(ingredientsInsert);

    return response.json("Prato atualizado com sucesso!");
  }

  async indexAll(request, response) {
    const search = optionalString(request.query.search, "Busca", { max: 60 });

    let query = knex("dishes");

    if (search) {
      query = query
        .select("*")
        .whereLike("name", `%${search}%`)
        .orWhereLike("description", `%${search}%`);
    } else {
      query = query.select("*");
    }

    const dishes = await query;

    return response.json(dishes);
  }

  async indexOne(request, response) {
    const id = requireId(request.params.id, "Id do prato");

    const dishes = await knex("dishes").where({ id }).first();

    const ingredients = await knex("ingredients").where({ dishes_id: id });

    return response.status(200).json({
      ...dishes,
      ingredients
    });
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

    await knex("dishes").where({ id }).delete();

    return response.json("Prato excluido com sucesso.");
  }

  async search(request, response) {
    const { q } = request.query;

    if (!q) {
      return response.status(400).json({ message: "Query de busca não informada" });
    }

    const dishes = await knex("dishes")
      .where("name", "like", `%${q}%`)
      .select("*");

    const ingredients = await knex("ingredients")
      .where("name", "like", `%${q}%`)
      .select("*");

  return response.json({ dishes, ingredients });
}

}

module.exports = DishesController;