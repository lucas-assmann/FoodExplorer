const { request, setupDatabase, clearTables, createUser } = require("./helpers");

beforeAll(setupDatabase);
beforeEach(clearTables);

const ADDRESS = {
  cep: "01310-100",
  street: "Avenida Paulista",
  number: "1000",
  complement: "apto 42",
  neighborhood: "Bela Vista",
  city: "São Paulo",
  state: "sp",
};

const baseUser = { name: "Ana Souza", email: "ana@teste.com", password: "senha123" };

const as = (req, token) => req.set("Authorization", `Bearer ${token}`);

async function tokenFor(user) {
  const response = await request.post("/sessions").send({ email: user.email, password: user.password });
  return response.body.token;
}

describe("POST /users com os dados opcionais", () => {
  test("grava telefone, nascimento e endereço", async () => {
    const response = await request.post("/users").send({
      ...baseUser,
      phone: "(11) 91234-5678",
      birth_date: "1995-03-20",
      address: ADDRESS,
    });

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({
      phone: "11912345678",
      birth_date: "1995-03-20",
      address: { ...ADDRESS, state: "SP" },
    });
  });

  test("sem os dados opcionais, eles ficam vazios", async () => {
    const response = await request.post("/users").send(baseUser);

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ phone: null, birth_date: null, address: null });
  });

  test("trata endereço com todos os campos em branco como vazio", async () => {
    const blank = Object.fromEntries(Object.keys(ADDRESS).map(key => [key, "  "]));

    const response = await request.post("/users").send({ ...baseUser, address: blank });

    expect(response.status).toBe(201);
    expect(response.body.address).toBeNull();
  });

  test.each([
    ["telefone sem DDD", { phone: "91234-5678" }, "Telefone deve ter DDD e 8 ou 9 dígitos."],
    ["telefone longo demais", { phone: "119123456789" }, "Telefone deve ter DDD e 8 ou 9 dígitos."],
    ["nascimento no futuro", { birth_date: "2999-01-01" }, "Data de nascimento inválida."],
    ["nascimento inexistente", { birth_date: "2001-02-30" }, "Data de nascimento inválida."],
    ["nascimento fora do formato", { birth_date: "20/03/1995" }, "Data de nascimento inválida."],
    ["nascimento há mais de 120 anos", { birth_date: "1850-01-01" }, "Data de nascimento inválida."],
    ["endereço sem cidade", { address: { ...ADDRESS, city: "" } }, "O campo Cidade é obrigatório."],
    ["endereço sem número", { address: { ...ADDRESS, number: undefined } }, "O campo Número é obrigatório."],
    ["UF com três letras", { address: { ...ADDRESS, state: "SPA" } }, "UF deve ter 2 letras."],
  ])("recusa %s com 400", async (_case, override, message) => {
    const response = await request.post("/users").send({ ...baseUser, ...override });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(message);
  });
});

describe("GET /users/me", () => {
  test("exige login", async () => {
    const response = await request.get("/users/me");

    expect(response.status).toBe(401);
  });

  test("devolve o perfil sem a senha", async () => {
    const user = await createUser();

    const response = await as(request.get("/users/me"), await tokenFor(user));

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ id: user.id, name: user.name, email: user.email });
    expect(response.body).not.toHaveProperty("password");
    expect(response.body).toHaveProperty("address");
  });
});

describe("PUT /users/me", () => {
  test("atualiza nome, telefone, nascimento e endereço", async () => {
    const user = await createUser({ profile: false });
    const token = await tokenFor(user);

    const response = await as(request.put("/users/me"), token).send({
      name: "Nome Novo",
      phone: "1133334444",
      birth_date: "2000-12-31",
      address: ADDRESS,
    });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({
      name: "Nome Novo",
      phone: "1133334444",
      birth_date: "2000-12-31",
      address: { ...ADDRESS, state: "SP" },
    });

    const again = await as(request.get("/users/me"), token);
    expect(again.body.name).toBe("Nome Novo");
  });

  test("apaga o endereço quando ele vem vazio", async () => {
    const user = await createUser();
    const token = await tokenFor(user);

    const response = await as(request.put("/users/me"), token).send({ name: user.name, address: null });

    expect(response.status).toBe(200);
    expect(response.body.address).toBeNull();
  });

  test("não muda e-mail nem papel", async () => {
    const user = await createUser();
    const token = await tokenFor(user);

    const response = await as(request.put("/users/me"), token).send({
      name: user.name,
      email: "outro@teste.com",
      role: "admin",
    });

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ email: user.email, role: "user" });
  });

  test("exige o nome", async () => {
    const user = await createUser();

    const response = await as(request.put("/users/me"), await tokenFor(user)).send({ phone: "11912345678" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("O campo Nome é obrigatório.");
  });
});
