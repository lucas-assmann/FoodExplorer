const AppError = require("../utils/AppError");

class DishPhotoUpdateService {
  constructor(dishesRepository, diskStorage) {
    this.dishesRepository = dishesRepository;
    this.diskStorage = diskStorage;
  }

  async execute({ id, photoFilename }) {
    const dish = await this.dishesRepository.findById(id);

    if (!dish) {
      throw new AppError("Prato não encontrado.", 404);
    }

    const fileName = await this.diskStorage.saveFile(photoFilename);

    // Se o banco falhar, a foto nova não fica sobrando e a antiga continua valendo.
    try {
      await this.dishesRepository.updatePhoto(id, fileName);
    } catch (error) {
      await this.diskStorage.deleteFile(fileName);
      throw error;
    }

    // A foto antiga só sai depois que a nova está no banco.
    await this.diskStorage.deleteFile(dish.photo);

    return this.dishesRepository.findWithIngredients(id);
  }
}

module.exports = DishPhotoUpdateService;
