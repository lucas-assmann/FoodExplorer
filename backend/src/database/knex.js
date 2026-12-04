const knex = require('knex');
const config = require('../../knexfile');

const environment = process.env.NODE_ENV === "test" ? "test" : "development";

const connection = knex(config[environment]);

module.exports = connection;
