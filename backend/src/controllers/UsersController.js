const { requireString, requireEmail } = require("../utils/validation");
const UsersRepository = require("../repositories/UsersRepository");
const UserCreateService = require("../services/UserCreateService");

class UsersController {
  async create(request, response) {
    const name = requireString(request.body.name, "Nome", { min: 2, max: 60 });
    const email = requireEmail(request.body.email);
    const password = requireString(request.body.password, "Senha", { min: 6, max: 72 });

    const userCreateService = new UserCreateService(new UsersRepository());
    const user = await userCreateService.execute({ name, email, password });

    return response.status(201).json(user);
  }
}

module.exports = UsersController;
