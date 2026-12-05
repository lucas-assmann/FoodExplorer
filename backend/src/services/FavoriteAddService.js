const AppError = require("../utils/AppError");

class FavoriteAddService {
  constructor(favoritesRepository, dishesRepository) {
    this.favoritesRepository = favoritesRepository;
    this.dishesRepository = dishesRepository;
  }

  async execute({ user_id, dish_id }) {
    if (!(await this.dishesRepository.findById(dish_id))) {
      throw new AppError("Prato não encontrado.", 404);
    }

    await this.favoritesRepository.add(user_id, dish_id);
  }
}

module.exports = FavoriteAddService;
