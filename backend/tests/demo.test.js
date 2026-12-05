// Modo de demonstração (deploy no Render): o banco e as fotos são recriados a cada início.
const fs = require("fs");
const os = require("os");
const path = require("path");
const knexFactory = require("knex");
const jwt = require("jsonwebtoken");
const supertest = require("supertest");

const knexfile = require("../knexfile");
const { uploadsFolder } = require("./helpers");

const BASE_SECRET = process.env.AUTH_SECRET;

process.env.DEMO_ADMIN_EMAIL = "admin@demo.com";
process.env.DEMO_ADMIN_PASSWORD = "senha-do-admin";

let tmpDir;
let knexConfig;

beforeEach(() => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "foodexplorer-demo-"));
  knexConfig = {
    ...knexfile.development,
    connection: { filename: path.join(tmpDir, "demo.db") },
  };
});

afterEach(() => {
  delete process.env.DEMO_MODE;
  fs.rmSync(tmpDir, { recursive: true, force: true });
});

// Abre o banco de teste, executa `fn` e fecha a conexão (no Windows, um arquivo aberto não pode ser apagado).
async function withDb(fn) {
  const db = knexFactory(knexConfig);
  try {
    return await fn(db);
  } finally {
    await db.destroy();
  }
}

function loadIsolated(modulePath) {
  let loaded;
  jest.isolateModules(() => {
    loaded = require(modulePath);
  });
  return loaded;
}

describe("resetDemoData", () => {
  const { resetDemoData } = require("../src/demo/resetDemoData");

  test("recria o catálogo de demonstração com as fotos", async () => {
    await resetDemoData({ knexConfig });

    await withDb(async db => {
      expect(await db("category").count({ n: "*" })).toEqual([{ n: 3 }]);
      expect(await db("dishes").count({ n: "*" })).toEqual([{ n: 8 }]);
      expect(await db("users").where({ role: "admin" }).count({ n: "*" })).toEqual([{ n: 1 }]);
    });

    const files = fs.readdirSync(uploadsFolder()).sort();
    expect(files).toHaveLength(8);
    expect(files.every(name => /^seed-.+\.png$/.test(name))).toBe(true);
  });

  test("apaga o que os visitantes fizeram e pode rodar de novo", async () => {
    await resetDemoData({ knexConfig });

    await withDb(async db => {
      const [userId] = await db("users").insert({
        name: "Visitante", email: "visitante@teste.com", password: "x", role: "user",
      });
      const [orderId] = await db("orders").insert({ user_id: userId, status: "pendente", total: 25 });
      const dish = await db("dishes").first();
      await db("order_items").insert({
        order_id: orderId, dish_id: dish.id, name: dish.name, price: dish.price, quantity: 1,
      });
    });
    fs.writeFileSync(path.join(uploadsFolder(), "visitante.png"), "x");

    await resetDemoData({ knexConfig });
    await resetDemoData({ knexConfig });

    await withDb(async db => {
      expect(await db("users").where({ email: "visitante@teste.com" }).first()).toBeUndefined();
      expect(await db("orders").count({ n: "*" })).toEqual([{ n: 0 }]);
      expect(await db("dishes").count({ n: "*" })).toEqual([{ n: 8 }]);
    });
    expect(fs.existsSync(path.join(uploadsFolder(), "visitante.png"))).toBe(false);
  });
});

describe("segredo dos tokens no modo de demonstração", () => {
  test("sem DEMO_MODE, o segredo é o do .env", () => {
    const env = loadIsolated("../src/configs/env");
    expect(env.DEMO_MODE).toBe(false);
    expect(env.AUTH_SECRET).toBe(BASE_SECRET);
  });

  test("com DEMO_MODE, cada início gera um segredo diferente", () => {
    process.env.DEMO_MODE = "true";
    const first = loadIsolated("../src/configs/env");
    const second = loadIsolated("../src/configs/env");

    expect(first.DEMO_MODE).toBe(true);
    expect(first.AUTH_SECRET).not.toBe(BASE_SECRET);
    expect(first.AUTH_SECRET.startsWith(BASE_SECRET)).toBe(true);
    expect(first.AUTH_SECRET).not.toBe(second.AUTH_SECRET);
  });

  test("um token de antes do reinício recebe 401", async () => {
    process.env.DEMO_MODE = "true";
    let app;
    let isolatedKnex;
    jest.isolateModules(() => {
      app = require("../src/app");
      isolatedKnex = require("../src/database/knex");
    });

    try {
      const oldToken = jwt.sign({ role: "user" }, BASE_SECRET, { subject: "1", expiresIn: "1d" });
      const response = await supertest(app).get("/users/me").set("Authorization", `Bearer ${oldToken}`);

      expect(response.status).toBe(401);
    } finally {
      await isolatedKnex.destroy();
    }
  });
});

describe("start:demo", () => {
  test("sem DEMO_MODE, recusa e não apaga o banco", async () => {
    const { startDemo } = require("../src/demo/start");
    const databaseFile = knexConfig.connection.filename;
    fs.writeFileSync(databaseFile, "banco que não pode sumir");

    await expect(startDemo({ knexConfig })).rejects.toThrow(
      "start:demo só roda com DEMO_MODE=true: ele apaga o banco e as fotos enviadas."
    );
    expect(fs.readFileSync(databaseFile, "utf8")).toBe("banco que não pode sumir");
  });
});
