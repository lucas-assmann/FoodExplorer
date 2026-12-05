const knex = require("../database/knex");

const ORDER_COLUMNS = ["orders.*", "users.name as user_name"];

class OrdersRepository {
  // Pedido e itens entram juntos ou não entram.
  async create({ user_id, total, delivery_address, delivery_phone, items }) {
    return knex.transaction(async trx => {
      const [id] = await trx("orders").insert({ user_id, total, delivery_address, delivery_phone });

      await trx("order_items").insert(items.map(item => ({ ...item, order_id: id })));

      return id;
    });
  }

  async findById(id) {
    return knex("orders").where({ id }).first();
  }

  async findWithItems(id) {
    const [order] = await this.findAll({ id });

    return order ?? null;
  }

  // Do mais novo para o mais antigo. Filtros: { user_id } ou { id }.
  async findAll({ user_id, id } = {}) {
    const query = knex("orders")
      .join("users", "users.id", "orders.user_id")
      .select(ORDER_COLUMNS)
      .orderBy("orders.id", "desc");

    if (user_id !== undefined) query.where("orders.user_id", user_id);
    if (id !== undefined) query.where("orders.id", id);

    const orders = await query;

    if (orders.length === 0) {
      return [];
    }

    const items = await knex("order_items")
      .whereIn("order_id", orders.map(order => order.id))
      .select("id", "order_id", "dish_id", "name", "price", "quantity")
      .orderBy("id");

    return orders.map(order => ({
      ...order,
      items: items
        .filter(item => item.order_id === order.id)
        .map(({ order_id: _orderId, ...item }) => item),
    }));
  }

  async updateStatus(id, status) {
    await knex("orders").where({ id }).update({ status, updated_at: knex.fn.now() });
  }
}

module.exports = OrdersRepository;
