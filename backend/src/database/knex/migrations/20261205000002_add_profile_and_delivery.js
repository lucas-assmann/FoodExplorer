// Perfil do cliente (todos opcionais) e a cópia do endereço no pedido.
// O pedido guarda o endereço e o telefone do momento da compra: se a
// pessoa mudar o perfil depois, os pedidos antigos não mudam.
exports.up = async knex => {
  await knex.schema.alterTable("users", table => {
    table.string("phone", 11);
    table.date("birth_date");
    table.string("address_cep", 9);
    table.string("address_street", 120);
    table.string("address_number", 10);
    table.string("address_complement", 60);
    table.string("address_neighborhood", 60);
    table.string("address_city", 60);
    table.string("address_state", 2);
  });

  await knex.schema.alterTable("orders", table => {
    table.string("delivery_address", 400);
    table.string("delivery_phone", 11);
  });
};

exports.down = async knex => {
  await knex.schema.alterTable("orders", table => {
    table.dropColumn("delivery_address");
    table.dropColumn("delivery_phone");
  });

  await knex.schema.alterTable("users", table => {
    table.dropColumn("phone");
    table.dropColumn("birth_date");
    table.dropColumn("address_cep");
    table.dropColumn("address_street");
    table.dropColumn("address_number");
    table.dropColumn("address_complement");
    table.dropColumn("address_neighborhood");
    table.dropColumn("address_city");
    table.dropColumn("address_state");
  });
};
