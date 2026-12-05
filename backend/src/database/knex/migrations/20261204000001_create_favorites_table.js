exports.up = knex => knex.schema.createTable("favorites", table => {
  table.increments("id").primary();
  table.integer("user_id").unsigned().notNullable().references("id").inTable("users").onDelete("CASCADE");
  table.integer("dish_id").unsigned().notNullable().references("id").inTable("dishes").onDelete("CASCADE");
  table.timestamp("created_at").defaultTo(knex.fn.now());

  table.unique(["user_id", "dish_id"]);
});

exports.down = knex => knex.schema.dropTable("favorites");
