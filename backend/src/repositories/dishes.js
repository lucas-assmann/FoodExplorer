const knex = require("../database/knex");

// Faz o texto da busca valer literalmente dentro de um LIKE.
function escapeLike(text) {
  return text.replace(/[\\%_]/g, char => `\\${char}`);
}

// Prato com a lista de ingredientes, ou null se não existir.
// `db` aceita uma transação do Knex.
async function findDishWithIngredients(id, db = knex) {
  const dish = await db("dishes").where({ id }).first();

  if (!dish) {
    return null;
  }

  const ingredients = await db("ingredients")
    .where({ dishes_id: id })
    .select("id", "name")
    .orderBy("name");

  return { ...dish, ingredients };
}

// Sem termo, todos os pratos. Com termo, os que têm o texto no nome,
// na descrição ou em algum ingrediente, sem repetir prato.
async function searchDishes(term) {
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

module.exports = {
  findDishWithIngredients,
  searchDishes,
};
