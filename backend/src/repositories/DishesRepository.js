const knex = require("../database/knex");

// Faz o texto da busca valer literalmente dentro de um LIKE.
function escapeLike(text) {
  return text.replace(/[\\%_]/g, char => `\\${char}`);
}

class DishesRepository {
  async findById(id) {
    return knex("dishes").where({ id }).first();
  }

  async findByIds(ids) {
    return knex("dishes").whereIn("id", ids).select("id", "name", "price", "photo");
  }

  // Prato com a lista de ingredientes, ou null se não existir.
  async findWithIngredients(id) {
    const dish = await this.findById(id);

    if (!dish) {
      return null;
    }

    const ingredients = await knex("ingredients")
      .where({ dishes_id: id })
      .select("id", "name")
      .orderBy("name");

    return { ...dish, ingredients };
  }

  // Sem termo, todos os pratos. Com termo, os que têm o texto no nome,
  // na descrição ou em algum ingrediente, sem repetir prato.
  async search(term) {
    const query = knex("dishes").select("dishes.*").orderBy(["category_id", "name"]);

    if (!term) {
      return query;
    }

    const pattern = `%${escapeLike(term)}%`;

    return query.where(builder => {
      builder
        .whereRaw("dishes.name LIKE ? ESCAPE '\\'", [pattern])
        .orWhereRaw("dishes.description LIKE ? ESCAPE '\\'", [pattern])
        .orWhereExists(
          knex("ingredients")
            .select(knex.raw("1"))
            .whereRaw("ingredients.dishes_id = dishes.id")
            .andWhereRaw("ingredients.name LIKE ? ESCAPE '\\'", [pattern])
        );
    });
  }

  // Prato e ingredientes entram juntos ou não entram.
  async create({ dish, ingredients, user_id, photo }) {
    return knex.transaction(async trx => {
      const [id] = await trx("dishes").insert({ ...dish, user_id, photo });

      await trx("ingredients").insert(
        ingredients.map(name => ({ dishes_id: id, name, user_id }))
      );

      return id;
    });
  }

  // Prato e ingredientes mudam juntos: se algo falhar, nada fica meio editado.
  async update(id, { dish, ingredients, user_id }) {
    await knex.transaction(async trx => {
      await trx("dishes").where({ id }).update({ ...dish, updated_at: trx.fn.now() });

      await trx("ingredients").where({ dishes_id: id }).del();

      await trx("ingredients").insert(
        ingredients.map(name => ({ name, dishes_id: id, user_id }))
      );
    });
  }

  // Os ingredientes saem junto (ON DELETE CASCADE).
  async delete(id) {
    await knex("dishes").where({ id }).delete();
  }

  async updatePhoto(id, photo) {
    await knex("dishes").where({ id }).update({ photo, updated_at: knex.fn.now() });
  }
}

module.exports = DishesRepository;
