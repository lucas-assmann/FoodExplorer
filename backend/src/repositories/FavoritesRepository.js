const knex = require("../database/knex");

class FavoritesRepository {
  // Pratos favoritos do usuário, do marcado mais recente para o mais antigo.
  async findDishesByUser(user_id) {
    return knex("favorites")
      .join("dishes", "dishes.id", "favorites.dish_id")
      .where("favorites.user_id", user_id)
      .select("dishes.*")
      .orderBy("favorites.id", "desc");
  }

  // Marcar de novo não duplica (índice único em user_id + dish_id).
  async add(user_id, dish_id) {
    await knex("favorites").insert({ user_id, dish_id }).onConflict(["user_id", "dish_id"]).ignore();
  }

  async remove(user_id, dish_id) {
    await knex("favorites").where({ user_id, dish_id }).delete();
  }
}

module.exports = FavoritesRepository;
