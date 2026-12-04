const path = require("path");

module.exports = {
  development: {
    client: 'sqlite3',
    connection: {
      filename: path.resolve(__dirname, "src", "database", "database.db")
    },
    pool: {
      afterCreate: (conn, cb) => conn.run("PRAGMA foreign_keys = ON", cb)
    },
    migrations: {
      directory: path.resolve(__dirname, "src", "database", "knex", "migrations")
    },
    seeds: {
      directory: "./src/database/knex/seeds"
    },
    useNullAsDefault: true
  },

  // Usado pelos testes (o Jest define NODE_ENV=test): banco em memória,
  // com uma conexão só, para todas as consultas verem as mesmas tabelas.
  test: {
    client: 'sqlite3',
    connection: {
      filename: ":memory:"
    },
    pool: {
      min: 1,
      max: 1,
      afterCreate: (conn, cb) => conn.run("PRAGMA foreign_keys = ON", cb)
    },
    migrations: {
      directory: path.resolve(__dirname, "src", "database", "knex", "migrations")
    },
    useNullAsDefault: true
  }
};
