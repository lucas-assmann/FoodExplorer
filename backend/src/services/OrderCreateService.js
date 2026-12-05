const AppError = require("../utils/AppError");
const { formatAddress } = require("../utils/address");
const OrderQuoteService = require("./OrderQuoteService");

class OrderCreateService {
  constructor(ordersRepository, dishesRepository, usersRepository) {
    this.ordersRepository = ordersRepository;
    this.usersRepository = usersRepository;
    this.orderQuoteService = new OrderQuoteService(dishesRepository);
  }

  // items: [{ dish_id, quantity }], já validados e sem repetição.
  // Nome e preço vêm sempre do banco e ficam copiados no item.
  // O endereço e o telefone do perfil ficam copiados no pedido.
  async execute({ user_id, items }) {
    const user = await this.usersRepository.findPublicById(user_id);

    if (!user?.address) {
      throw new AppError("Cadastre um endereço de entrega antes de fazer o pedido.", 400);
    }

    const quote = await this.orderQuoteService.execute(items);

    if (quote.missing_dish_ids.length > 0) {
      throw new AppError("Um dos pratos do pedido não existe mais.", 400);
    }

    const id = await this.ordersRepository.create({
      user_id,
      total: quote.total,
      delivery_address: formatAddress(user.address),
      delivery_phone: user.phone,
      items: quote.items.map(({ dish_id, name, price, quantity }) => ({ dish_id, name, price, quantity })),
    });

    return this.ordersRepository.findWithItems(id);
  }
}

module.exports = OrderCreateService;
