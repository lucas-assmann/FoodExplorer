const { request, setupDatabase, clearTables, createUser } = require("./helpers");

beforeAll(setupDatabase);
beforeEach(clearTables);

describe("POST /sessions", () => {
  test("entra e devolve o token e o usuário sem dados sensíveis", async () => {
    const user = await createUser();

    const response = await request
      .post("/sessions")
      .send({ email: user.email, password: user.password });

    expect(response.status).toBe(200);
    expect(typeof response.body.token).toBe("string");
    expect(response.body.user).toEqual({ id: user.id, name: user.name, role: "user" });
  });

  test("recusa senha errada com 401", async () => {
    const user = await createUser();

    const response = await request
      .post("/sessions")
      .send({ email: user.email, password: "outra-senha" });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("E-mail ou senha incorretos.");
  });

  test("recusa e-mail inexistente com a mesma mensagem", async () => {
    const response = await request
      .post("/sessions")
      .send({ email: "ninguem@teste.com", password: "senha123" });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("E-mail ou senha incorretos.");
  });

  test("aceita a senha com espaços nas pontas", async () => {
    const user = await createUser({ password: "senha123" });

    const response = await request
      .post("/sessions")
      .send({ email: user.email, password: "  senha123  " });

    expect(response.status).toBe(200);
  });

  test("recusa login sem senha com 400", async () => {
    const response = await request.post("/sessions").send({ email: "ana@teste.com" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("O campo Senha é obrigatório.");
  });
});
