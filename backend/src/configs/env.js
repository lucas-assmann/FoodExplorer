require("dotenv").config({ quiet: true });

const crypto = require("crypto");

const MIN_SECRET_LENGTH = 32;

const AUTH_SECRET = process.env.AUTH_SECRET;

if (!AUTH_SECRET || AUTH_SECRET.length < MIN_SECRET_LENGTH) {
  throw new Error(
    `AUTH_SECRET ausente ou curto demais (mínimo de ${MIN_SECRET_LENGTH} caracteres). Veja o .env.example.`
  );
}

// Modo de demonstração (deploy no Render): o banco é recriado a cada início e os
// ids de usuário se repetem. Um sufixo novo no segredo invalida os tokens antigos,
// para um visitante não entrar na conta de outro com um token de antes do reinício.
const DEMO_MODE = process.env.DEMO_MODE === "true";
const TOKEN_SECRET = DEMO_MODE
  ? AUTH_SECRET + crypto.randomBytes(16).toString("hex")
  : AUTH_SECRET;

const PORT = Number(process.env.PORT) || 3000;

const CORS_ORIGINS = (process.env.CORS_ORIGINS || "http://localhost:5173")
  .split(",")
  .map(origin => origin.trim())
  .filter(Boolean);

module.exports = {
  AUTH_SECRET: TOKEN_SECRET,
  DEMO_MODE,
  PORT,
  CORS_ORIGINS,
};
