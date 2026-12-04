const knex = require("../database/knex");

class CategoriesRepository {
  async findAll() {
    return knex("category").select("id", "name").orderBy("id");
  }

  async exists(id) {
    const category = await knex("category").where({ id }).first();

    return Boolean(category);
  }
}

module.exports = CategoriesRepository;
