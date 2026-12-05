const { requireString } = require("../utils/validation");
const UsersRepository = require("../repositories/UsersRepository");
const SessionCreateService = require("../services/SessionCreateService");

class SessionsUserController {
  async create(request, response) {
    // Sem checar o formato: um e-mail inválido recebe a mesma resposta de
    // "e-mail ou senha incorretos".
    const email = requireString(request.body.email, "E-mail").toLowerCase();
    const password = requireString(request.body.password, "Senha");

    const sessionCreateService = new SessionCreateService(new UsersRepository());
    const session = await sessionCreateService.execute({ email, password });

    return response.status(200).json(session);
  }
}

module.exports = SessionsUserController;
