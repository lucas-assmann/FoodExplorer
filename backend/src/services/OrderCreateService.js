const AppError = require("../utils/AppError");
const OrderQuoteService = require("./OrderQuoteService");

class OrderCreateService {
  constructor(ordersRepository, dishesRepository) {
    this.ordersRepository = ordersRepository;
    this.orderQuoteService = new OrderQuoteService(dishesRepository);
  }

  // items: [{ dish_id, quantity }], já validados e sem repetição.
  // Nome e preço vêm sempre do banco e ficam copiados no item.
  async execute({ user_id, items }) {
    const quote = await this.orderQuoteService.execute(items);

    if (quote.missing_dish_ids.length > 0) {
      throw new AppError("Um dos pratos do pedido não existe mais.", 400);
    }

    const id = await this.ordersRepository.create({
      user_id,
      total: quote.total,
      items: quote.items.map(({ dish_id, name, price, quantity }) => ({ dish_id, name, price, quantity })),
    });

    return this.ordersRepository.findWithItems(id);
  }
}

module.exports = OrderCreateService;
