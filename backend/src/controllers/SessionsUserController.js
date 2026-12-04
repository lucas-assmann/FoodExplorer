const { requireString } = require("../utils/validation");
const UsersRepository = require("../repositories/UsersRepository");
const SessionCreateService = require("../services/SessionCreateService");

class SessionsUserController {
  async create(request, response) {
    const email = requireString(request.body.email, "E-mail");
    const password = requireString(request.body.password, "Senha");

    const sessionCreateService = new SessionCreateService(new UsersRepository());
    const session = await sessionCreateService.execute({ email, password });

    return response.status(200).json(session);
  }
}

module.exports = SessionsUserController;
