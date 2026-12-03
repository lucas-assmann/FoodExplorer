const knex = require("../database/knex");

class CategoriesController {
  async index(request, response) {
    const categories = await knex("category").select("id", "name").orderBy("id");

    return response.json(categories);
  }
}

module.exports = CategoriesController;
