// Nome e preço são copiados do prato no momento do pedido: o histórico
// continua certo mesmo se o prato mudar de preço ou for excluído.
exports.up = knex => knex.schema.createTable("order_items", table => {
  table.increments("id").primary();
  table.integer("order_id").unsigned().notNullable().references("id").inTable("orders").onDelete("CASCADE");
  table.integer("dish_id").unsigned().nullable().references("id").inTable("dishes").onDelete("SET NULL");
  table.text("name").notNullable();
  table.decimal("price", 10, 2).notNullable();
  table.integer("quantity").notNullable();
});

exports.down = knex => knex.schema.dropTable("order_items");
