const env = require("./env");

module.exports = {
  jwt: {
    secret : env.AUTH_SECRET,
    expiresIn : '1d'
  }
}