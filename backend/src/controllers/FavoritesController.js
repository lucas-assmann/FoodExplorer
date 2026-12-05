const { requireId } = require("../utils/validation");
const FavoritesRepository = require("../repositories/FavoritesRepository");
const DishesRepository = require("../repositories/DishesRepository");
const FavoriteAddService = require("../services/FavoriteAddService");

// Só clientes chegam aqui (verifyUserAuthorization("user") nas rotas).
class FavoritesController {
  async index(request, response) {
    const dishes = await new FavoritesRepository().findDishesByUser(request.user.id);

    return response.json(dishes);
  }

  async add(request, response) {
    const dish_id = requireId(request.params.dish_id, "Id do prato");

    const favoriteAddService = new FavoriteAddService(new FavoritesRepository(), new DishesRepository());
    await favoriteAddService.execute({ user_id: request.user.id, dish_id });

    return response.status(204).send();
  }

  async remove(request, response) {
    const dish_id = requireId(request.params.dish_id, "Id do prato");

    await new FavoritesRepository().remove(request.user.id, dish_id);

    return response.status(204).send();
  }
}

module.exports = FavoritesController;
