const knex = require("../database/knex");
const AppError = require("../utils/AppError");
const { compare } = require("bcryptjs");
const authConfig = require("../configs/auth");
const { sign } = require("jsonwebtoken");
const { requireString } = require("../utils/validation");

class SessionsUserController {
  async create(request, response) {
    const email = requireString(request.body.email, "E-mail");
    const password = requireString(request.body.password, "Senha");

    const user = await knex("users").where({ email }).first();

    if (!user) {
      throw new AppError("E-mail ou senha incorretos.", 401);
    }

    const passwordMatched = await compare(password, user.password);

    if (!passwordMatched) {
      throw new AppError("E-mail ou senha incorretos.", 401);
    }

    const { secret, expiresIn } = authConfig.jwt;

    const token = sign({ role: user.role }, secret, {
      subject: String(user.id),
      expiresIn,
    });

    const userResponse = {
      id: user.id,
      name: user.name,
      role: user.role,
    };

    return response.status(200).json({ user: userResponse, token });
  }
}

module.exports = SessionsUserController;