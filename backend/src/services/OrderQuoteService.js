// Cotação do carrinho com os dados atuais do banco: nome, preço e foto de
// cada prato, o total e os pratos que não existem mais.
class OrderQuoteService {
  constructor(dishesRepository) {
    this.dishesRepository = dishesRepository;
  }

  // items: [{ dish_id, quantity }], já validados e sem repetição.
  async execute(items) {
    const dishes = await this.dishesRepository.findByIds(items.map(item => item.dish_id));
    const dishById = new Map(dishes.map(dish => [dish.id, dish]));

    const available = items.filter(item => dishById.has(item.dish_id));
    const missing_dish_ids = items
      .filter(item => !dishById.has(item.dish_id))
      .map(item => item.dish_id);

    const quotedItems = available.map(({ dish_id, quantity }) => {
      const { name, price, photo } = dishById.get(dish_id);
      return { dish_id, name, price, photo, quantity };
    });

    // Soma em centavos, para não acumular erro de ponto flutuante.
    const totalInCents = quotedItems.reduce(
      (sum, item) => sum + Math.round(item.price * 100) * item.quantity,
      0
    );

    return { items: quotedItems, missing_dish_ids, total: totalInCents / 100 };
  }
}

module.exports = OrderQuoteService;
