const AppError = require("../utils/AppError");
const { requireString, optionalString } = require("../utils/validation");

const ADDRESS_FIELDS = ["cep", "street", "number", "complement", "neighborhood", "city", "state"];
const MAX_AGE = 120;

function fail(message) {
  throw new AppError(message, 400);
}

function isBlank(value) {
  return value === undefined || value === null || String(value).trim() === "";
}

// Telefone com DDD: 10 dígitos (fixo) ou 11 (celular). Gravado só com os números.
function parsePhone(value) {
  if (isBlank(value)) return null;

  const digits = String(value).replace(/\D/g, "");

  if (digits.length < 10 || digits.length > 11) {
    fail("Telefone deve ter DDD e 8 ou 9 dígitos.");
  }

  return digits;
}

// AAAA-MM-DD, uma data que existe, no passado e de no máximo 120 anos atrás.
function parseBirthDate(value) {
  if (isBlank(value)) return null;

  const text = String(value).trim();
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) fail("Data de nascimento inválida.");

  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const exists =
    date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  const today = new Date();

  if (!exists || date > today || year < today.getUTCFullYear() - MAX_AGE) {
    fail("Data de nascimento inválida.");
  }

  return text;
}

function requireField(address, key, label, max) {
  const value = address[key];
  return requireString(isBlank(value) ? "" : String(value), label, { max });
}

// Endereço completo ou vazio; só o complemento é opcional.
// O CEP não tem o formato validado (decisão do proprietário).
function parseAddress(value) {
  if (value === undefined || value === null) return null;

  if (typeof value !== "object" || Array.isArray(value)) {
    fail("Endereço inválido.");
  }

  if (ADDRESS_FIELDS.every(key => isBlank(value[key]))) return null;

  const address = {
    cep: requireField(value, "cep", "CEP", 9),
    street: requireField(value, "street", "Rua", 120),
    number: requireField(value, "number", "Número", 10),
    complement: optionalString(value.complement, "Complemento", { max: 60 }),
    neighborhood: requireField(value, "neighborhood", "Bairro", 60),
    city: requireField(value, "city", "Cidade", 60),
    state: requireField(value, "state", "UF", 10).toUpperCase(),
  };

  if (!/^[A-Z]{2}$/.test(address.state)) {
    fail("UF deve ter 2 letras.");
  }

  return address;
}

// Os dados opcionais do perfil: telefone, nascimento e endereço.
function parseProfile(body = {}) {
  return {
    phone: parsePhone(body.phone),
    birth_date: parseBirthDate(body.birth_date),
    address: parseAddress(body.address),
  };
}

module.exports = { parseProfile };
