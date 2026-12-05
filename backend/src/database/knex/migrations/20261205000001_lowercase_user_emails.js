// Maiúsculas não diferenciam e-mails (regra do proprietário).
// Passa os e-mails existentes para minúsculas e impede duplicatas daqui
// em diante. Se já houver duas contas que só diferem nas maiúsculas, a
// migration para sem mudar nada: juntar contas é decisão de uma pessoa.
exports.up = async knex => {
  const duplicates = await knex("users")
    .select(knex.raw("lower(trim(email)) as normalized"))
    .count("* as total")
    .groupByRaw("lower(trim(email))")
    .havingRaw("count(*) > 1");

  if (duplicates.length > 0) {
    const list = duplicates.map(row => row.normalized).join(", ");
    throw new Error(`Contas com o mesmo e-mail em maiúsculas diferentes: ${list}. Resolva antes de migrar.`);
  }

  await knex("users").update({ email: knex.raw("lower(trim(email))") });

  await knex.schema.alterTable("users", table => {
    table.unique(["email"], { indexName: "users_email_unique" });
  });
};

// Desfaz só o índice: as maiúsculas originais não têm como voltar.
exports.down = async knex => {
  await knex.schema.alterTable("users", table => {
    table.dropUnique(["email"], "users_email_unique");
  });
};
