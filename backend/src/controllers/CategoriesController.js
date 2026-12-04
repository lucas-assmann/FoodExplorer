const CategoriesRepository = require("../repositories/CategoriesRepository");

class CategoriesController {
  async index(request, response) {
    const categories = await new CategoriesRepository().findAll();

    return response.json(categories);
  }
}

module.exports = CategoriesController;
