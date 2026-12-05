const AppError = require("../utils/AppError");
const { requireId } = require("../utils/validation");
const DishesRepository = require("../repositories/DishesRepository");
const DiskStorage = require("../providers/DiskStorage");
const DishPhotoUpdateService = require("../services/DishPhotoUpdateService");

class DishesPhotoController {
  // A permissão de admin é conferida pelo middleware verifyUserAuthorization na rota.
  async update(request, response) {
    const id = requireId(request.params.id, "Id do prato");

    if (!request.file) {
      throw new AppError("Envie a foto do prato.", 400);
    }

    const dishPhotoUpdateService = new DishPhotoUpdateService(new DishesRepository(), new DiskStorage());
    const dish = await dishPhotoUpdateService.execute({ id, photoFilename: request.file.filename });

    return response.json(dish);
  }
}

module.exports = DishesPhotoController;
