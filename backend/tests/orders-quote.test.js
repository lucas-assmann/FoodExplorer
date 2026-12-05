const { request, knex, setupDatabase, clearTables, loginAs, createUser } = require("./helpers");

let userToken;
let adminToken;
let bolo;
let suco;

beforeAll(setupDatabase);
beforeEach(async () => {
  await clearTables();
  userToken = await loginAs("user");
  adminToken = await loginAs("admin");
  const admin = await createUser({ role: "admin" });
  [bolo] = await knex("dishes").insert({
    name: "Bolo", price: 12.5, category_id: 2, user_id: admin.id, photo: "bolo.png",
  });
  [suco] = await knex("dishes").insert({ name: "Suco", price: 8.9, category_id: 3, user_id: admin.id });
});

const quote = (items, token = userToken) =>
  request.post("/orders/quote").set("Authorization", `Bearer ${token}`).send({ items });

describe("POST /orders/quote", () => {
  test("devolve nome, preço e foto atuais de cada prato e o total", async () => {
    const response = await quote([
      { dish_id: bolo, quantity: 2 },
      { dish_id: suco, quantity: 1 },
    ]);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      items: [
        { dish_id: bolo, name: "Bolo", price: 12.5, photo: "bolo.png", quantity: 2 },
        { dish_id: suco, name: "Suco", price: 8.9, photo: null, quantity: 1 },
      ],
      missing_dish_ids: [],
      total: 33.9,
    });
  });

  test("usa o preço novo depois que o admin muda o prato", async () => {
    await knex("dishes").where({ id: bolo }).update({ price: 15, name: "Bolo de cenoura" });

    const response = await quote([{ dish_id: bolo, quantity: 2 }]);

    expect(response.body.items[0]).toMatchObject({ name: "Bolo de cenoura", price: 15 });
    expect(response.body.total).toBe(30);
  });

  test("lista os pratos excluídos à parte, sem recusar a cotação", async () => {
    await knex("dishes").where({ id: suco }).delete();

    const response = await quote([
      { dish_id: bolo, quantity: 1 },
      { dish_id: suco, quantity: 3 },
    ]);

    expect(response.status).toBe(200);
    expect(response.body.items).toEqual([expect.objectContaining({ dish_id: bolo })]);
    expect(response.body.missing_dish_ids).toEqual([suco]);
    expect(response.body.total).toBe(12.5);
  });

  test("não grava nenhum pedido", async () => {
    await quote([{ dish_id: bolo, quantity: 1 }]);

    expect(await knex("orders")).toHaveLength(0);
  });

  test("recusa a lista inválida com a mesma regra do pedido", async () => {
    const response = await quote([{ dish_id: bolo, quantity: 0 }]);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Quantidade deve ser um número inteiro entre 1 e 99.");
  });

  test("é só para clientes", async () => {
    expect((await quote([{ dish_id: bolo, quantity: 1 }], adminToken)).status).toBe(403);
    expect((await request.post("/orders/quote").send({ items: [] })).status).toBe(401);
  });
});
