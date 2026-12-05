require("dotenv").config({ quiet: true });

const MIN_SECRET_LENGTH = 32;

const AUTH_SECRET = process.env.AUTH_SECRET;

if (!AUTH_SECRET || AUTH_SECRET.length < MIN_SECRET_LENGTH) {
  throw new Error(
    `AUTH_SECRET ausente ou curto demais (mínimo de ${MIN_SECRET_LENGTH} caracteres). Veja o .env.example.`
  );
}

const PORT = Number(process.env.PORT) || 3000;

const CORS_ORIGINS = (process.env.CORS_ORIGINS || "http://localhost:5173")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean);

module.exports = {
  AUTH_SECRET,
  PORT,
  CORS_ORIGINS,
};
