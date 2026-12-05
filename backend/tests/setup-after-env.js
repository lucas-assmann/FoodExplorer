// Depois de cada arquivo de teste: fecha o banco em memória e apaga a pasta temporária.
const fs = require("fs");
const knex = require("../src/database/knex");

afterAll(async () => {
  await knex.destroy();
  fs.rmSync(process.env.TMP_FOLDER, { recursive: true, force: true });
});
