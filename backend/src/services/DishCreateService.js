const ensureCategoryExists = require("./ensureCategoryExists");

class DishCreateService {
  constructor(dishesRepository, categoriesRepository, diskStorage) {
    this.dishesRepository = dishesRepository;
    this.categoriesRepository = categoriesRepository;
    this.diskStorage = diskStorage;
  }

  async execute({ dish, user_id, photoFilename }) {
    const { ingredients, ...fields } = dish;

    await ensureCategoryExists(this.categoriesRepository, fields.category_id);

    // Se o banco falhar, a foto ainda está em tmp/ e o handler de erro do app a apaga.
    const id = await this.dishesRepository.create({
      dish: fields,
      ingredients,
      user_id,
      photo: photoFilename,
    });

    // Só depois do banco confirmar, a foto vai para a pasta servida em /files.
    await this.diskStorage.saveFile(photoFilename);

    return this.dishesRepository.findWithIngredients(id);
  }
}

module.exports = DishCreateService;
