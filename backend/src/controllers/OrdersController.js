const { requireId } = require("../utils/validation");
const { parseOrderItems } = require("../validators/orderValidator");
const OrdersRepository = require("../repositories/OrdersRepository");
const DishesRepository = require("../repositories/DishesRepository");
const UsersRepository = require("../repositories/UsersRepository");
const OrderCreateService = require("../services/OrderCreateService");
const OrderQuoteService = require("../services/OrderQuoteService");
const OrderStatusUpdateService = require("../services/OrderStatusUpdateService");

class OrdersController {
  async create(request, response) {
    const items = parseOrderItems(request.body.items);

    const orderCreateService = new OrderCreateService(
      new OrdersRepository(),
      new DishesRepository(),
      new UsersRepository()
    );
    const order = await orderCreateService.execute({ user_id: request.user.id, items });

    return response.status(201).json(order);
  }

  // Preços atuais do carrinho, sem gravar nada.
  async quote(request, response) {
    const items = parseOrderItems(request.body.items);

    const quote = await new OrderQuoteService(new DishesRepository()).execute(items);

    return response.json(quote);
  }

  // O cliente vê os próprios pedidos; o admin vê todos.
  async index(request, response) {
    const { id, role } = request.user;
    const filter = role === "admin" ? {} : { user_id: id };

    const orders = await new OrdersRepository().findAll(filter);

    return response.json(orders);
  }

  async updateStatus(request, response) {
    const id = requireId(request.params.id, "Id do pedido");

    const orderStatusUpdateService = new OrderStatusUpdateService(new OrdersRepository());
    const order = await orderStatusUpdateService.execute({ id, status: request.body.status });

    return response.json(order);
  }
}

module.exports = OrdersController;
