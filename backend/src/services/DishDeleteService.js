const AppError = require("../utils/AppError");

class DishDeleteService {
  constructor(dishesRepository, diskStorage) {
    this.dishesRepository = dishesRepository;
    this.diskStorage = diskStorage;
  }

  async execute(id) {
    const dish = await this.dishesRepository.findById(id);

    if (!dish) {
      throw new AppError("Prato não encontrado.", 404);
    }

    // A foto só sai depois do banco.
    await this.dishesRepository.delete(id);
    await this.diskStorage.deleteFile(dish.photo);
  }
}

module.exports = DishDeleteService;
