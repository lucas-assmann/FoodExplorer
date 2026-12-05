const fs = require("fs");
const supertest = require("supertest");
const { hash } = require("bcryptjs");

const app = require("../src/app");
const knex = require("../src/database/knex");
const { TMP_FOLDER, UPLOADS_FOLDER } = require("../src/configs/upload");

const request = supertest(app);

// Bytes de um PNG de 1×1. O multer confia no tipo informado, mas o arquivo é um PNG de verdade.
const PNG = Buffer.from(
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
  "base64"
);

const CATEGORIES = [
  { id: 1, name: "Refeições" },
  { id: 2, name: "Sobremesas" },
  { id: 3, name: "Bebidas" },
];

async function setupDatabase() {
  await knex.migrate.latest();
  await knex("category").insert(CATEGORIES);
}

async function clearTables() {
  await knex("order_items").del();
  await knex("orders").del();
  await knex("favorites").del();
  await knex("ingredients").del();
  await knex("dishes").del();
  await knex("users").del();
}

let userCount = 0;

// Endereço e telefone de teste, gravados nos clientes por padrão (o pedido exige endereço).
const TEST_PROFILE = {
  phone: "11912345678",
  address_cep: "01310-100",
  address_street: "Avenida Paulista",
  address_number: "1000",
  address_complement: null,
  address_neighborhood: "Bela Vista",
  address_city: "São Paulo",
  address_state: "SP",
};

// `profile: false` cria o cliente sem telefone nem endereço.
async function createUser({ role = "user", email, password = "senha123", profile = role === "user" } = {}) {
  userCount += 1;
  const user = {
    name: `Pessoa ${userCount}`,
    email: email ?? `pessoa${userCount}@teste.com`,
    role,
  };

  const [id] = await knex("users").insert({
    ...user,
    ...(profile ? TEST_PROFILE : {}),
    password: await hash(password, 4),
  });

  return { id, ...user, password };
}

async function loginAs(role = "user") {
  const user = await createUser({ role });
  const response = await request
    .post("/sessions")
    .send({ email: user.email, password: user.password });

  return response.body.token;
}

function tmpFolder() {
  return TMP_FOLDER;
}

function uploadsFolder() {
  return UPLOADS_FOLDER;
}

// Arquivos soltos na pasta temporária (sem contar a subpasta uploads).
function tmpFiles() {
  return fs.readdirSync(TMP_FOLDER).filter(name => name !== "uploads");
}

module.exports = {
  request,
  knex,
  PNG,
  setupDatabase,
  clearTables,
  createUser,
  loginAs,
  tmpFolder,
  uploadsFolder,
  tmpFiles,
};
