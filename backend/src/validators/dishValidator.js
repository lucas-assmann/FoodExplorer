const {
  requireString,
  optionalString,
  requireNumber,
  requireId,
  requireStringArray,
} = require("../utils/validation");

// Formato dos campos de um prato, igual na criação e na edição.
// Se a categoria existe é regra de negócio, conferida nos services.
function parseDishBody(body) {
  return {
    name: requireString(body.name, "Nome", { min: 2, max: 60 }),
    description: optionalString(body.description, "Descrição", { max: 300 }),
    price: requireNumber(body.price, "Preço", { min: 0.01, max: 9999.99 }),
    category_id: requireId(body.category_id, "Id da categoria"),
    ingredients: requireStringArray(body.ingredients, "Ingredientes", {
      minItems: 1,
      maxItems: 20,
      maxLength: 40,
    }),
  };
}

module.exports = { parseDishBody };
