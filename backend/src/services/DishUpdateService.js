const AppError = require("../utils/AppError");
const ensureCategoryExists = require("./ensureCategoryExists");

class DishUpdateService {
  constructor(dishesRepository, categoriesRepository) {
    this.dishesRepository = dishesRepository;
    this.categoriesRepository = categoriesRepository;
  }

  async execute({ id, dish, user_id }) {
    const { ingredients, ...fields } = dish;

    await ensureCategoryExists(this.categoriesRepository, fields.category_id);

    if (!(await this.dishesRepository.findById(id))) {
      throw new AppError("Prato não encontrado.", 404);
    }

    await this.dishesRepository.update(id, { dish: fields, ingredients, user_id });

    return this.dishesRepository.findWithIngredients(id);
  }
}

module.exports = DishUpdateService;
