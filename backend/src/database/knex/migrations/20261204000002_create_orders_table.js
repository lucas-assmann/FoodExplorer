exports.up = knex => knex.schema.createTable("orders", table => {
  table.increments("id").primary();
  table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
  table.enum("status", ["pendente", "preparando", "entregue"]).notNullable().defaultTo("pendente");
  table.decimal("total", 10, 2).notNullable();

  table.timestamp("created_at").defaultTo(knex.fn.now());
  table.timestamp("updated_at").defaultTo(knex.fn.now());
});

exports.down = knex => knex.schema.dropTable("orders");
