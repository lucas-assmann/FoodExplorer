const AppError = require("../utils/AppError");
const knex = require("../database/knex");
const bcrypt = require("bcryptjs");
const { requireString, requireEmail } = require("../utils/validation");

class UsersController {
  async create(request, response) {
    const name = requireString(request.body.name, "Nome", { min: 2, max: 60 });
    const email = requireEmail(request.body.email);
    const password = requireString(request.body.password, "Senha", { min: 6, max: 72 });

    const user = await knex("users").where({ email }).first();

    if (user) {
      throw new AppError("Este e-mail já está cadastrado.", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 8);

    const [id] = await knex("users").insert({
      name,
      email,
      password: hashedPassword
    });

    const created = await knex("users").where({ id }).select("id", "name", "email", "role").first();

    return response.status(201).json(created);
  }
}

module.exports = UsersController;