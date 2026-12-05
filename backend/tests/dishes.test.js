const fs = require("fs");
const path = require("path");
const {
  request, knex, setupDatabase, clearTables, loginAs, uploadsFolder, tmpFiles, PNG,
} = require("./helpers");
const { createDish } = require("./dish-helpers");

let adminToken;

beforeAll(setupDatabase);
beforeEach(async () => {
  await clearTables();
  adminToken = await loginAs("admin");
});

const auth = () => ["Authorization", `Bearer ${adminToken}`];
const photoExists = filename => fs.existsSync(path.join(uploadsFolder(), filename));

describe("POST /dishes", () => {
  test("cria o prato com ingredientes em ordem alfabética e salva a foto", async () => {
    const response = await createDish(adminToken);

    expect(response.status).toBe(201);
    expect(response.body).toMatchObject({ name: "Salada Ravanello", price: 25.5, category_id: 1 });
    expect(response.body.ingredients.map(item => item.name)).toEqual(["alface", "rabanete"]);
    expect(photoExists(response.body.photo)).toBe(true);
    expect(tmpFiles()).toEqual([]);
  });

  test("aceita um único ingrediente enviado como texto", async () => {
    const response = await createDish(adminToken, { ingredients: "rabanete" });

    expect(response.status).toBe(201);
    expect(response.body.ingredients.map(item => item.name)).toEqual(["rabanete"]);
  });

  test("descarta ingredientes repetidos e em branco", async () => {
    const response = await createDish(adminToken, { ingredients: ["alface", " alface ", "", "tomate"] });

    expect(response.status).toBe(201);
    expect(response.body.ingredients.map(item => item.name)).toEqual(["alface", "tomate"]);
  });

  test("recusa prato sem foto", async () => {
    const response = await createDish(adminToken, {}, { photo: false });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Envie a foto do prato.");
  });

  test("recusa arquivo que não é imagem", async () => {
    const response = await createDish(adminToken, {}, {
      photo: { buffer: Buffer.from("texto"), filename: "nota.txt", contentType: "text/plain" },
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Envie uma imagem JPG, PNG ou WEBP.");
    expect(tmpFiles()).toEqual([]);
  });

  test("recusa foto com mais de 2 MB", async () => {
    const response = await createDish(adminToken, {}, {
      photo: { buffer: Buffer.alloc(2 * 1024 * 1024 + 1), filename: "grande.png", contentType: "image/png" },
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("A imagem deve ter no máximo 2 MB.");
    expect(tmpFiles()).toEqual([]);
  });

  test("recusa categoria inexistente sem deixar a foto na pasta temporária", async () => {
    const response = await createDish(adminToken, { category_id: "99" });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Categoria inválida.");
    expect(tmpFiles()).toEqual([]);
    expect(await knex("dishes")).toHaveLength(0);
  });

  test("recusa preço zero sem deixar a foto na pasta temporária", async () => {
    const response = await createDish(adminToken, { price: "0" });

    expect(response.status).toBe(400);
    expect(tmpFiles()).toEqual([]);
  });
});

describe("leitura", () => {
  const get = url => request.get(url).set(...auth());

  beforeEach(async () => {
    await createDish(adminToken, { name: "Suco de maracujá", category_id: "3", description: "Gelado.", ingredients: ["maracujá"] });
    await createDish(adminToken, { name: "Torta de limão", category_id: "2", description: "Com merengue.", ingredients: ["limão", "açúcar"] });
    await createDish(adminToken, { name: "Salada de limão", category_id: "1", description: "Leve.", ingredients: ["alface", "limão"] });
  });

  test("lista todos em ordem de categoria", async () => {
    const response = await get("/dishes");

    expect(response.status).toBe(200);
    expect(response.body.map(dish => dish.name)).toEqual(["Salada de limão", "Torta de limão", "Suco de maracujá"]);
  });

  test.each([
    ["nome", "torta", ["Torta de limão"]],
    ["descrição", "gelado", ["Suco de maracujá"]],
    ["ingrediente", "alface", ["Salada de limão"]],
  ])("busca pelo %s", async (_field, term, expected) => {
    const response = await get(`/dishes?search=${encodeURIComponent(term)}`);

    expect(response.body.map(dish => dish.name)).toEqual(expected);
  });

  test("prato com o termo no nome e num ingrediente aparece uma vez", async () => {
    const response = await get(`/dishes?search=${encodeURIComponent("limão")}`);

    expect(response.body.map(dish => dish.name)).toEqual(["Salada de limão", "Torta de limão"]);
  });

  test("% na busca vale literalmente", async () => {
    const response = await get(`/dishes?search=${encodeURIComponent("%")}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual([]);
  });

  test("GET /dishes/:id devolve o prato com ingredientes", async () => {
    const [{ id }] = await knex("dishes").where({ name: "Torta de limão" });

    const response = await get(`/dishes/${id}`);

    expect(response.status).toBe(200);
    expect(response.body.ingredients.map(item => item.name)).toEqual(["açúcar", "limão"]);
  });

  test("GET /dishes/:id de prato inexistente responde 404", async () => {
    const response = await get("/dishes/9999");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe("Prato não encontrado.");
  });

  test("GET /dishes/abc responde 400", async () => {
    const response = await get("/dishes/abc");

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Id do prato inválido.");
  });
});

describe("edição, exclusão e foto", () => {
  let dish;

  beforeEach(async () => {
    dish = (await createDish(adminToken)).body;
  });

  const validBody = {
    name: "Salada Nova",
    description: "Outra descrição.",
    price: 30,
    category_id: 2,
    ingredients: ["pepino", "tomate"],
  };

  test("PUT atualiza o prato e troca a lista de ingredientes inteira", async () => {
    await knex("dishes").where({ id: dish.id }).update({ updated_at: "2000-01-01 00:00:00" });

    const response = await request.put(`/dishes/${dish.id}`).set(...auth()).send(validBody);

    expect(response.status).toBe(200);
    expect(response.body).toMatchObject({ name: "Salada Nova", price: 30, category_id: 2 });
    expect(response.body.ingredients.map(item => item.name)).toEqual(["pepino", "tomate"]);
    expect(response.body.updated_at).not.toBe("2000-01-01 00:00:00");
    expect(await knex("ingredients").where({ dishes_id: dish.id })).toHaveLength(2);
  });

  test("PUT com nome vazio responde 400 e não muda nada", async () => {
    const response = await request.put(`/dishes/${dish.id}`).set(...auth()).send({ ...validBody, name: "" });

    expect(response.status).toBe(400);
    const saved = await knex("dishes").where({ id: dish.id }).first();
    expect(saved.name).toBe("Salada Ravanello");
  });

  test("PUT em prato inexistente responde 404", async () => {
    const response = await request.put("/dishes/9999").set(...auth()).send(validBody);

    expect(response.status).toBe(404);
  });

  test("DELETE apaga o prato, os ingredientes e a foto", async () => {
    const response = await request.delete(`/dishes/${dish.id}`).set(...auth());

    expect(response.status).toBe(204);
    expect((await request.get(`/dishes/${dish.id}`).set(...auth())).status).toBe(404);
    expect(await knex("ingredients").where({ dishes_id: dish.id })).toHaveLength(0);
    expect(photoExists(dish.photo)).toBe(false);
  });

  test("DELETE em prato inexistente responde 404", async () => {
    const response = await request.delete("/dishes/9999").set(...auth());

    expect(response.status).toBe(404);
  });

  test("PATCH /dishes/photo/:id troca a foto e apaga a antiga", async () => {
    const response = await request
      .patch(`/dishes/photo/${dish.id}`)
      .set(...auth())
      .attach("photo", PNG, { filename: "nova.png", contentType: "image/png" });

    expect(response.status).toBe(200);
    expect(response.body.photo).not.toBe(dish.photo);
    expect(photoExists(response.body.photo)).toBe(true);
    expect(photoExists(dish.photo)).toBe(false);
  });

  test("PATCH em prato inexistente responde 404 sem deixar a foto na pasta temporária", async () => {
    const response = await request
      .patch("/dishes/photo/9999")
      .set(...auth())
      .attach("photo", PNG, { filename: "nova.png", contentType: "image/png" });

    expect(response.status).toBe(404);
    expect(tmpFiles()).toEqual([]);
  });
});
