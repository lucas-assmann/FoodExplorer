const { compare } = require("bcryptjs");
const { sign } = require("jsonwebtoken");
const AppError = require("../utils/AppError");
const authConfig = require("../configs/auth");

class SessionCreateService {
  constructor(usersRepository) {
    this.usersRepository = usersRepository;
  }

  async execute({ email, password }) {
    const user = await this.usersRepository.findByEmail(email);

    // A mesma mensagem para e-mail e senha: não revela quais e-mails existem.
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

    return {
      user: { id: user.id, name: user.name, role: user.role },
      token,
    };
  }
}

module.exports = SessionCreateService;
