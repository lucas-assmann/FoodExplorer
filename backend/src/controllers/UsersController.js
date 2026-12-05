const { requireString, requireEmail } = require("../utils/validation");
const { parseProfile } = require("../validators/profileValidator");
const UsersRepository = require("../repositories/UsersRepository");
const UserCreateService = require("../services/UserCreateService");

class UsersController {
  async create(request, response) {
    const name = requireString(request.body.name, "Nome", { min: 2, max: 60 });
    const email = requireEmail(request.body.email);
    const password = requireString(request.body.password, "Senha", { min: 6, max: 72 });
    // Telefone, nascimento e endereço: opcionais no cadastro.
    const profile = parseProfile(request.body);

    const userCreateService = new UserCreateService(new UsersRepository());
    const user = await userCreateService.execute({ name, email, password, profile });

    return response.status(201).json(user);
  }

  // Perfil de quem está logado.
  async show(request, response) {
    const user = await new UsersRepository().findPublicById(request.user.id);

    return response.json(user);
  }

  // Atualiza o nome e os dados opcionais. Campo ausente = apagado
  // (a tela de perfil sempre manda o formulário inteiro).
  async update(request, response) {
    const name = requireString(request.body.name, "Nome", { min: 2, max: 60 });
    const profile = parseProfile(request.body);

    const user = await new UsersRepository().updateProfile(request.user.id, { name, ...profile });

    return response.json(user);
  }
}

module.exports = UsersController;
