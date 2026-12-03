const AppError = require("../utils/AppError");
const knex = require("../database/knex");
const DiskStorage = require("../providers/DiskStorage");
const { requireId } = require("../utils/validation");
const { findDishWithIngredients } = require("../repositories/dishes");

class DishesPhotoController {
  // A permissão de admin é conferida pelo middleware verifyUserAuthorization na rota.
  async update(request, response) {
    const id = requireId(request.params.id, "Id do prato");

    if (!request.file) {
      throw new AppError("Envie a foto do prato.", 400);
    }

    const dish = await knex("dishes").where({ id }).first();

    if (!dish) {
      throw new AppError("Prato não encontrado.", 404);
    }

    const diskStorage = new DiskStorage();
    const fileName = await diskStorage.saveFile(request.file.filename);

    // Se o banco falhar, a foto nova não fica sobrando e a antiga continua valendo.
    try {
      await knex("dishes")
        .where({ id })
        .update({ photo: fileName, updated_at: knex.fn.now() });
    } catch (error) {
      await diskStorage.deleteFile(fileName);
      throw error;
    }

    // A foto antiga só sai depois que a nova está no banco.
    await diskStorage.deleteFile(dish.photo);

    return response.json(await findDishWithIngredients(id));
  }
}

module.exports = DishesPhotoController;
