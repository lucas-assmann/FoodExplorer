const { hash } = require("bcryptjs");
const AppError = require("../utils/AppError");

class UserCreateService {
  constructor(usersRepository) {
    this.usersRepository = usersRepository;
  }

  async execute({ name, email, password, profile }) {
    const existing = await this.usersRepository.findByEmail(email);

    if (existing) {
      throw new AppError("Este e-mail já está cadastrado.", 409);
    }

    const hashedPassword = await hash(password, 8);

    const id = await this.usersRepository.create({ name, email, password: hashedPassword, profile });

    return this.usersRepository.findPublicById(id);
  }
}

module.exports = UserCreateService;
