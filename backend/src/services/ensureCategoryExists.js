const AppError = require("../utils/AppError");

async function ensureCategoryExists(categoriesRepository, category_id) {
  if (!(await categoriesRepository.exists(category_id))) {
    throw new AppError("Categoria inválida.", 400);
  }
}

module.exports = ensureCategoryExists;
