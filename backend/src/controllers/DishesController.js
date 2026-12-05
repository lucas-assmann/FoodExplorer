const AppError = require("../utils/AppError");
const { optionalString, requireId } = require("../utils/validation");
const { parseDishBody } = require("../validators/dishValidator");
const DishesRepository = require("../repositories/DishesRepository");
const CategoriesRepository = require("../repositories/CategoriesRepository");
const DiskStorage = require("../providers/DiskStorage");
const DishCreateService = require("../services/DishCreateService");
const DishUpdateService = require("../services/DishUpdateService");
const DishDeleteService = require("../services/DishDeleteService");

// A permissão de admin é conferida pelo middleware verifyUserAuthorization nas rotas.
class DishesController {
  async create(request, response) {
    if (!request.file) {
      throw new AppError("Envie a foto do prato.", 400);
    }

    const dish = parseDishBody(request.body);

    const dishCreateService = new DishCreateService(
      new DishesRepository(),
      new CategoriesRepository(),
      new DiskStorage()
    );
    const created = await dishCreateService.execute({
      dish,
      user_id: request.user.id,
      photoFilename: request.file.filename,
    });

    return response.status(201).json(created);
  }

  async update(request, response) {
    const id = requireId(request.params.id, "Id do prato");
    const dish = parseDishBody(request.body);

    const dishUpdateService = new DishUpdateService(new DishesRepository(), new CategoriesRepository());
    const updated = await dishUpdateService.execute({ id, dish, user_id: request.user.id });

    return response.json(updated);
  }

  async indexAll(request, response) {
    const search = optionalString(request.query.search, "Busca", { max: 60 });

    const dishes = await new DishesRepository().search(search);

    return response.json(dishes);
  }

  async indexOne(request, response) {
    const id = requireId(request.params.id, "Id do prato");

    const dish = await new DishesRepository().findWithIngredients(id);

    if (!dish) {
      throw new AppError("Prato não encontrado.", 404);
    }

    return response.json(dish);
  }

  async delete(request, response) {
    const id = requireId(request.params.id, "Id do prato");

    const dishDeleteService = new DishDeleteService(new DishesRepository(), new DiskStorage());
    await dishDeleteService.execute(id);

    return response.status(204).send();
  }
}

module.exports = DishesController;
