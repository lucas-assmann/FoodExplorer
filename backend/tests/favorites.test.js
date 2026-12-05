const { request, knex, setupDatabase, clearTables, loginAs, createUser } = require("./helpers");

let token;
let dishIds;

beforeAll(setupDatabase);
beforeEach(async () => {
  await clearTables();
  token = await loginAs("user");
  const admin = await createUser({ role: "admin" });
  dishIds = [];
  for (const name of ["Bolo", "Salada"]) {
    const [id] = await knex("dishes").insert({ name, price: 10, category_id: 1, user_id: admin.id });
    dishIds.push(id);
  }
});

const as = (req, t = token) => req.set("Authorization", `Bearer ${t}`);

describe("favoritos", () => {
  test("começa sem favoritos", async () => {
    const response = await as(request.get("/favorites"));

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  test("PUT marca e GET lista os pratos favoritos", async () => {
    const put = await as(request.put(`/favorites/${dishIds[1]}`));
    const list = await as(request.get("/favorites"));

    expect(put.status).toBe(204);
    expect(list.body).toHaveLength(1);
    expect(list.body[0]).toMatchObject({ id: dishIds[1], name: "Salada", price: 10 });
  });

  test("PUT repetido não duplica", async () => {
    await as(request.put(`/favorites/${dishIds[0]}`));
    const again = await as(request.put(`/favorites/${dishIds[0]}`));

    expect(again.status).toBe(204);
    expect(await knex("favorites")).toHaveLength(1);
  });

  test("DELETE desmarca e repetir não dá erro", async () => {
    await as(request.put(`/favorites/${dishIds[0]}`));

    const first = await as(request.delete(`/favorites/${dishIds[0]}`));
    const second = await as(request.delete(`/favorites/${dishIds[0]}`));

    expect(first.status).toBe(204);
    expect(second.status).toBe(204);
    expect((await as(request.get("/favorites"))).body).toEqual([]);
  });

  test("cada cliente vê só os próprios favoritos", async () => {
    const otherToken = await loginAs("user");
    await as(request.put(`/favorites/${dishIds[0]}`), otherToken);

    const mine = await as(request.get("/favorites"));

    expect(mine.body).toEqual([]);
  });

  test("PUT em prato inexistente responde 404", async () => {
    const response = await as(request.put("/favorites/9999"));

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Prato não encontrado.");
  });

  test("PUT com id inválido responde 400", async () => {
    const response = await as(request.put("/favorites/abc"));

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Id do prato inválido.");
  });

  test("excluir o prato tira ele dos favoritos", async () => {
    await as(request.put(`/favorites/${dishIds[0]}`));
    await knex("dishes").where({ id: dishIds[0] }).delete();

    expect((await as(request.get("/favorites"))).body).toEqual([]);
  });

  test("admin recebe 403 e sem login 401", async () => {
    const adminToken = await loginAs("admin");

    expect((await as(request.get("/favorites"), adminToken)).status).toBe(403);
    expect((await request.get("/favorites")).status).toBe(401);
  });
});
