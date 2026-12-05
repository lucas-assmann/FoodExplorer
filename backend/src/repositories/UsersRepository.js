const knex = require("../database/knex");

class UsersRepository {
  // Com o hash da senha: uso interno (login e checagem de e-mail).
  // Compara sem diferenciar maiúsculas.
  async findByEmail(email) {
    return knex("users").whereRaw("lower(email) = ?", [email.toLowerCase()]).first();
  }

  async create({ name, email, password }) {
    const [id] = await knex("users").insert({ name, email, password });

    return id;
  }

  async findPublicById(id) {
    return knex("users").where({ id }).select("id", "name", "email", "role").first();
  }
}

module.exports = UsersRepository;
