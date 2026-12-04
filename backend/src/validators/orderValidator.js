const AppError = require("../utils/AppError");
const { requireId } = require("../utils/validation");

const MAX_ITEMS = 50;
const MAX_QUANTITY = 99;
const QUANTITY_MESSAGE = `Quantidade deve ser um número inteiro entre 1 e ${MAX_QUANTITY}.`;

function requireQuantity(value) {
  if (!Number.isInteger(value) || value < 1 || value > MAX_QUANTITY) {
    throw new AppError(QUANTITY_MESSAGE, 400);
  }

  return value;
}

// Lista de { dish_id, quantity }. Só esses dois campos contam: preço e nome
// vêm do banco. O mesmo prato repetido é somado.
function parseOrderItems(items) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new AppError("Inclua pelo menos um prato no pedido.", 400);
  }

  const quantities = new Map();

  for (const item of items) {
    const dish_id = requireId(item?.dish_id, "Id do prato");
    const quantity = requireQuantity(item?.quantity);

    quantities.set(dish_id, (quantities.get(dish_id) ?? 0) + quantity);
  }

  if (quantities.size > MAX_ITEMS) {
    throw new AppError(`O pedido aceita no máximo ${MAX_ITEMS} pratos diferentes.`, 400);
  }

  return [...quantities].map(([dish_id, quantity]) => ({
    dish_id,
    quantity: requireQuantity(quantity),
  }));
}

module.exports = { parseOrderItems };
