const { request } = require("./helpers");

describe("app", () => {
  test("rota inexistente responde 404 em JSON", async () => {
    const response = await request.get("/rota-que-nao-existe");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({ status: "error", message: "Rota não encontrada." });
  });

  test("JSON malformado responde 400", async () => {
    const response = await request
      .post("/sessions")
      .set("Content-Type", "application/json")
      .send("{nao é json");

    expect(response.status).toBe(400);
    expect(response.body).toEqual({ status: "error", message: "JSON inválido." });
  });
});
