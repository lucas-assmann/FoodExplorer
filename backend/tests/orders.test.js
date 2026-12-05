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
  [bolo] = await knex("dishes").insert({ name: "Bolo", price: 12.5, category_id: 2, user_id: admin.id });
  [suco] = await knex("dishes").insert({ name: "Suco", price: 8.9, category_id: 3, user_id: admin.id });
});

const as = (req, token) => req.set("Authorization", `Bearer ${token}`);
const placeOrder = (items, token = userToken) => as(request.post("/orders"), token).send({ items });

describe("POST /orders", () => {
  test("recusa pedido de quem não tem endereço com 400", async () => {
    const semEndereco = await createUser({ profile: false });
    const session = await request.post("/sessions").send({ email: semEndereco.email, password: semEndereco.password });

    const response = await placeOrder([{ dish_id: bolo, quantity: 1 }], session.body.token);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Cadastre um endereço de entrega antes de fazer o pedido.");
    expect(await knex("orders").count("* as total").first()).toEqual({ total: 0 });
  });

  test("guarda uma cópia do endereço e do telefone de entrega", async () => {
    const response = await placeOrder([{ dish_id: bolo, quantity: 1 }]);

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      delivery_address: "Avenida Paulista, 1000, Bela Vista, São Paulo/SP, CEP 01310-100",
      delivery_phone: "11912345678",
    });
  });

  test("mudar o endereço depois não altera o pedido antigo", async () => {
    const order = await placeOrder([{ dish_id: bolo, quantity: 1 }]);

    await as(request.put("/users/me"), userToken).send({
      name: "Quem Pediu",
      address: { cep: "20000-000", street: "Rua Nova", number: "5", neighborhood: "Centro", city: "Rio de Janeiro", state: "RJ" },
    });

    const list = await as(request.get("/orders"), userToken);
    const same = list.body.find(item => item.id === order.body.id);

    expect(same.delivery_address).toBe("Avenida Paulista, 1000, Bela Vista, São Paulo/SP, CEP 01310-100");
  });

  test("cria o pedido pendente com o total calculado pelo banco", async () => {
    const response = await placeOrder([
      { dish_id: bolo, quantity: 2 },
      { dish_id: suco, quantity: 1 },
    ]);

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ status: "pendente", total: 33.9 });
    expect(response.body.items).toEqual([
      expect.objectContaining({ dish_id: bolo, name: "Bolo", price: 12.5, quantity: 2 }),
      expect.objectContaining({ dish_id: suco, name: "Suco", price: 8.9, quantity: 1 }),
    ]);
  });

  test("ignora preço e nome enviados pelo cliente", async () => {
    const response = await placeOrder([{ dish_id: bolo, quantity: 1, price: 0.01, name: "Grátis" }]);

    expect(response.body.total).toBe(12.5);
    expect(response.body.items[0]).toMatchObject({ name: "Bolo", price: 12.5 });
  });

  test("soma o mesmo prato repetido na lista", async () => {
    const response = await placeOrder([
      { dish_id: bolo, quantity: 1 },
      { dish_id: bolo, quantity: 2 },
    ]);

    expect(response.body.items).toHaveLength(1);
    expect(response.body.items[0].quantity).toBe(3);
    expect(response.body.total).toBe(37.5);
  });

  test("o item guarda nome e preço da hora do pedido", async () => {
    const order = (await placeOrder([{ dish_id: bolo, quantity: 1 }])).body;
    await knex("dishes").where({ id: bolo }).update({ price: 99, name: "Bolo novo" });
    await knex("dishes").where({ id: suco }).delete();

    const list = await as(request.get("/orders"), userToken);

    expect(list.body[0].id).toBe(order.id);
    expect(list.body[0].items[0]).toMatchObject({ name: "Bolo", price: 12.5 });
  });

  test("excluir o prato mantém o item no histórico, sem o link", async () => {
    await placeOrder([{ dish_id: bolo, quantity: 1 }]);
    await knex("dishes").where({ id: bolo }).delete();

    const list = await as(request.get("/orders"), userToken);

    expect(list.body[0].items[0]).toMatchObject({ dish_id: null, name: "Bolo" });
  });

  test.each([
    ["lista vazia", [], "Inclua pelo menos um prato no pedido."],
    ["sem lista", undefined, "Inclua pelo menos um prato no pedido."],
    ["quantidade zero", [{ dish_id: 1, quantity: 0 }], "Quantidade deve ser um número inteiro entre 1 e 99."],
    ["quantidade quebrada", [{ dish_id: 1, quantity: 1.5 }], "Quantidade deve ser um número inteiro entre 1 e 99."],
    ["quantidade 100", [{ dish_id: 1, quantity: 100 }], "Quantidade deve ser um número inteiro entre 1 e 99."],
    ["id inválido", [{ dish_id: "abc", quantity: 1 }], "Id do prato inválido."],
  ])("recusa %s com 400", async (_case, items, message) => {
    const response = await placeOrder(items);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(message);
    expect(await knex("orders")).toHaveLength(0);
  });

  test("recusa mais de 50 pratos diferentes", async () => {
    const items = Array.from({ length: 51 }, (_, index) => ({ dish_id: index + 1, quantity: 1 }));

    const response = await placeOrder(items);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("O pedido aceita no máximo 50 pratos diferentes.");
  });

  test("soma acima de 99 do mesmo prato é recusada", async () => {
    const response = await placeOrder([
      { dish_id: bolo, quantity: 60 },
      { dish_id: bolo, quantity: 40 },
    ]);

    expect(response.status).toBe(400);
  });

  test("prato inexistente recusa o pedido inteiro", async () => {
    const response = await placeOrder([
      { dish_id: bolo, quantity: 1 },
      { dish_id: 9999, quantity: 1 },
    ]);

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Um dos pratos do pedido não existe mais.");
    expect(await knex("orders")).toHaveLength(0);
  });

  test("admin não faz pedido", async () => {
    const response = await placeOrder([{ dish_id: bolo, quantity: 1 }], adminToken);

    expect(response.status).toBe(403);
  });
});

describe("GET /orders", () => {
  test("cliente vê só os próprios pedidos, do mais novo para o mais antigo", async () => {
    const first = (await placeOrder([{ dish_id: bolo, quantity: 1 }])).body;
    const second = (await placeOrder([{ dish_id: suco, quantity: 1 }])).body;
    const otherToken = await loginAs("user");
    await placeOrder([{ dish_id: bolo, quantity: 5 }], otherToken);

    const response = await as(request.get("/orders"), userToken);

    expect(response.status).toBe(200);
    expect(response.body.map(order => order.id)).toEqual([second.id, first.id]);
  });

  test("admin vê os pedidos de todos, com o nome do cliente", async () => {
    await placeOrder([{ dish_id: bolo, quantity: 1 }]);
    const otherToken = await loginAs("user");
    await placeOrder([{ dish_id: suco, quantity: 1 }], otherToken);

    const response = await as(request.get("/orders"), adminToken);

    expect(response.body).toHaveLength(2);
    expect(response.body[0].user_name).toEqual(expect.any(String));
  });

  test("sem login responde 401", async () => {
    expect((await request.get("/orders")).status).toBe(401);
  });
});

describe("PATCH /orders/:id/status", () => {
  let order;

  beforeEach(async () => {
    order = (await placeOrder([{ dish_id: bolo, quantity: 1 }])).body;
  });

  const setStatus = (id, status, token = adminToken) =>
    as(request.patch(`/orders/${id}/status`), token).send({ status });

  test("admin muda o status", async () => {
    const response = await setStatus(order.id, "preparando");

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ id: order.id, status: "preparando" });
    expect(response.body.items).toHaveLength(1);
  });

  test("admin pode voltar o status para corrigir um engano", async () => {
    await setStatus(order.id, "entregue");

    const response = await setStatus(order.id, "pendente");

    expect(response.body.status).toBe("pendente");
  });

  test("status desconhecido responde 400", async () => {
    const response = await setStatus(order.id, "cancelado");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Status inválido.");
  });

  test("pedido inexistente responde 404", async () => {
    const response = await setStatus(9999, "entregue");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Pedido não encontrado.");
  });

  test("cliente não muda status", async () => {
    const response = await setStatus(order.id, "entregue", userToken);

    expect(response.status).toBe(403);
  });
});
