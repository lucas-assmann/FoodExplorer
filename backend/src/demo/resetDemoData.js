const fs = require("fs");
const path = require("path");
const knexFactory = require("knex");
const { UPLOADS_FOLDER } = require("../configs/upload");

const SEEDS_FOLDER = path.resolve(__dirname, "..", "database", "knex", "seeds");

// Recria a demonstração do zero: apaga o banco e as fotos enviadas, cria as
// tabelas e roda o seed (admin de demonstração e catálogo com fotos).
// Usado no deploy do Render, onde o disco não guarda nada entre um início e outro.
async function resetDemoData({ knexConfig }) {
  const databaseFile = knexConfig.connection.filename;

  await fs.promises.rm(databaseFile, { force: true });
  await fs.promises.rm(UPLOADS_FOLDER, { recursive: true, force: true });
  await fs.promises.mkdir(UPLOADS_FOLDER, { recursive: true });

  const knex = knexFactory(knexConfig);

  try {
    await knex.migrate.latest();
    await knex.seed.run({ directory: SEEDS_FOLDER });
  } finally {
    await knex.destroy();
  }
}

module.exports = { resetDemoData };
