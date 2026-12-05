require("dotenv").config({ quiet: true });

const { hash } = require("bcryptjs");

// Cria (ou atualiza) a conta de admin de demonstração a partir do .env.
// Não apaga outros usuários.
exports.seed = async function (knex) {
  const email = process.env.DEMO_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.DEMO_ADMIN_PASSWORD?.trim();

  if (!email || !password) {
    throw new Error(
      "Defina DEMO_ADMIN_EMAIL e DEMO_ADMIN_PASSWORD no .env antes de rodar o seed. Veja o .env.example."
    );
  }

  const hashedPassword = await hash(password, 8);
  const existing = await knex("users").where({ email }).first();

  if (existing) {
    await knex("users")
      .where({ id: existing.id })
      .update({ password: hashedPassword, role: "admin" });
    return;
  }

  await knex("users").insert({
    name: "Admin Demo",
    email,
    password: hashedPassword,
    role: "admin",
  });
};
