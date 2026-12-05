const { request, setupDatabase, clearTables, loginAs } = require("./helpers");

beforeAll(setupDatabase);
beforeEach(clearTables);

test("GET /categories lista as categorias em ordem de id", async () => {
  const token = await loginAs("user");

  const response = await request.get("/categories").set("Authorization", `Bearer ${token}`);

  expect(response.status).toBe(200);
  expect(response.body).toEqual([
    { id: 1, name: "Refeições" },
    { id: 2, name: "Sobremesas" },
    { id: 3, name: "Bebidas" },
  ]);
});
