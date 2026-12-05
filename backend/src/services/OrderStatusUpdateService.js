const AppError = require("../utils/AppError");

const ORDER_STATUSES = ["pendente", "preparando", "entregue"];

class OrderStatusUpdateService {
  constructor(ordersRepository) {
    this.ordersRepository = ordersRepository;
  }

  // Qualquer troca entre os três status vale, para o admin corrigir um engano.
  async execute({ id, status }) {
    if (!ORDER_STATUSES.includes(status)) {
      throw new AppError("Status inválido.", 400);
    }

    if (!(await this.ordersRepository.findById(id))) {
      throw new AppError("Pedido não encontrado.", 404);
    }

    await this.ordersRepository.updateStatus(id, status);

    return this.ordersRepository.findWithItems(id);
  }
}

module.exports = OrderStatusUpdateService;
