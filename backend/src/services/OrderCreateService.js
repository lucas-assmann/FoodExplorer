const AppError = require("../utils/AppError");

class OrderCreateService {
  constructor(ordersRepository, dishesRepository) {
    this.ordersRepository = ordersRepository;
    this.dishesRepository = dishesRepository;
  }

  // items: [{ dish_id, quantity }], já validados e sem repetição.
  async execute({ user_id, items }) {
    const dishes = await this.dishesRepository.findByIds(items.map(item => item.dish_id));

    if (dishes.length !== items.length) {
      throw new AppError("Um dos pratos do pedido não existe mais.", 400);
    }

    const dishById = new Map(dishes.map(dish => [dish.id, dish]));

    const orderItems = items.map(({ dish_id, quantity }) => {
      const { name, price } = dishById.get(dish_id);
      return { dish_id, name, price, quantity };
    });

    // Soma em centavos, para não acumular erro de ponto flutuante.
    const totalInCents = orderItems.reduce(
      (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
      0
    );

    const id = await this.ordersRepository.create({
      user_id,
      total: totalInCents / 100,
      items: orderItems,
    });

    return this.ordersRepository.findWithItems(id);
  }
}

module.exports = OrderCreateService;
