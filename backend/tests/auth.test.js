const { sign } = require("jsonwebtoken");
const { request, knex, setupDatabase, clearTables, loginAs, createUser, PNG } = require("./helpers");

beforeAll(setupDatabase);
beforeEach(clearTables);

const INVALID_SESSION = "Sessão inválida ou expirada. Faça login novamente.";

describe("autenticação", () => {
  test("sem Authorization responde 401", async () => {
    const response = await request.get("/dishes");

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Faça login para continuar.");
  });

  test.each([
    ["Bearer sem token", "Bearer"],
    ["token lixo", "Bearer lixo"],
    ["token de outro segredo", `Bearer ${sign({ role: "admin" }, "outro-segredo-qualquer", { subject: "1" })}`],
  ])("%s responde 401", async (_case, header) => {
    const response = await request.get("/dishes").set("Authorization", header);

    expect(response.status).toBe(401);
    expect(response.body.message).toBe(INVALID_SESSION);
  });
});

describe("permissões", () => {
  let userToken;
  let dishId;

  beforeEach(async () => {
    userToken = await loginAs("user");
    const admin = await createUser({ role: "admin" });
    [dishId] = await knex("dishes").insert({
      name: "Prato", price: 10, category_id: 1, user_id: admin.id, photo: null,
    });
  });

  test.each([
    ["POST /dishes", () => request.post("/dishes").attach("photo", PNG, { filename: "p.png", contentType: "image/png" })],
    ["PUT /dishes/:id", () => request.put(`/dishes/${dishId}`).send({ name: "Outro" })],
    ["DELETE /dishes/:id", () => request.delete(`/dishes/${dishId}`)],
    ["PATCH /dishes/photo/:id", () => request.patch(`/dishes/photo/${dishId}`).attach("photo", PNG, { filename: "p.png", contentType: "image/png" })],
  ])("usuário comum em %s recebe 403", async (_route, makeRequest) => {
    const response = await makeRequest().set("Authorization", `Bearer ${userToken}`);

    expect(response.status).toBe(403);
    expect(response.body.message).toBe("Acesso negado.");
  });

  test("usuário comum lista e vê pratos", async () => {
    const list = await request.get("/dishes").set("Authorization", `Bearer ${userToken}`);
    const one = await request.get(`/dishes/${dishId}`).set("Authorization", `Bearer ${userToken}`);

    expect(list.status).toBe(200);
    expect(one.status).toBe(200);
  });
});
