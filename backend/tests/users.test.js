const { request, setupDatabase, clearTables } = require("./helpers");

const validUser = { name: "Ana Souza", email: "ana@teste.com", password: "senha123" };

beforeAll(setupDatabase);
beforeEach(clearTables);

describe("POST /users", () => {
  test("cadastra e devolve só os dados públicos", async () => {
    const response = await request.post("/users").send(validUser);

    expect(response.status).toBe(201);
    expect(Object.keys(response.body).sort()).toEqual(
      ["address", "birth_date", "email", "id", "name", "phone", "role"]
    );
    expect(response.body).toMatchObject({ name: "Ana Souza", email: "ana@teste.com", role: "user" });
  });

  test("grava nome e e-mail sem os espaços das pontas", async () => {
    const response = await request
      .post("/users")
      .send({ ...validUser, name: "  Ana Souza  ", email: "  ana@teste.com  " });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ name: "Ana Souza", email: "ana@teste.com" });
  });

  test("recusa e-mail já cadastrado com 409", async () => {
    await request.post("/users").send(validUser);

    const response = await request.post("/users").send(validUser);

    expect(response.status).toBe(409);
    expect(response.body.message).toBe("Este e-mail já está cadastrado.");
  });

  // Regra do proprietário: maiúsculas não diferenciam e-mails.
  test("trata e-mails que só diferem nas maiúsculas como o mesmo e-mail", async () => {
    await request.post("/users").send(validUser);

    const response = await request.post("/users").send({ ...validUser, email: "Ana@teste.com" });

    expect(response.status).toBe(409);
  });

  test("grava o e-mail em minúsculas", async () => {
    const response = await request.post("/users").send({ ...validUser, email: "Ana.Souza@Teste.COM" });

    expect(response.status).toBe(201);
    expect(response.body.email).toBe("ana.souza@teste.com");
  });

  test.each([
    ["nome curto", { name: "A" }, "Nome deve ter no mínimo 2 caracteres."],
    ["e-mail inválido", { email: "ana@" }, "E-mail inválido."],
    ["senha curta", { password: "12345" }, "Senha deve ter no mínimo 6 caracteres."],
  ])("recusa %s com 400", async (_case, override, message) => {
    const response = await request.post("/users").send({ ...validUser, ...override });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(message);
  });

  test("recusa corpo vazio com 400", async () => {
    const response = await request.post("/users").send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("O campo Nome é obrigatório.");
  });
});
