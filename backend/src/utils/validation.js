const AppError = require("./AppError");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fail(message) {
  throw new AppError(message, 400);
}

function requireString(value, label, { min = 1, max = 255 } = {}) {
  if (typeof value !== "string" || value.trim() === "") {
    fail(`O campo ${label} é obrigatório.`);
  }

  const text = value.trim();

  if (text.length < min) {
    fail(`${label} deve ter no mínimo ${min} caracteres.`);
  }

  if (text.length > max) {
    fail(`${label} deve ter no máximo ${max} caracteres.`);
  }

  return text;
}

function optionalString(value, label, { max = 255 } = {}) {
  if (value === undefined || value === null || String(value).trim() === "") {
    return null;
  }

  return requireString(String(value), label, { max });
}

function requireEmail(value) {
  const email = requireString(value, "E-mail", { max: 254 });

  if (!EMAIL_REGEX.test(email)) {
    fail("E-mail inválido.");
  }

  // Maiúsculas não diferenciam e-mails: Ana@x.com e ana@x.com são o mesmo.
  return email.toLowerCase();
}

function requireNumber(value, label, { min, max } = {}) {
  const isNumericText = typeof value === "string" && value.trim() !== "";
  const number = typeof value === "number" || isNumericText ? Number(value) : NaN;

  if (!Number.isFinite(number)) {
    fail(`${label} deve ser um número.`);
  }

  if (min !== undefined && number < min) {
    fail(`${label} deve ser no mínimo ${min.toLocaleString("pt-BR")}.`);
  }

  if (max !== undefined && number > max) {
    fail(`${label} deve ser no máximo ${max.toLocaleString("pt-BR")}.`);
  }

  return number;
}

// O label deve começar com "Id" (ex.: "Id do prato"), para a frase concordar.
function requireId(value, label = "Id") {
  const id = Number(value);

  if (!Number.isInteger(id) || id <= 0) {
    fail(`${label} inválido.`);
  }

  return id;
}

function requireStringArray(value, label, { minItems = 1, maxItems = 20, maxLength = 40 } = {}) {
  const list = typeof value === "string" ? [value] : value;

  if (!Array.isArray(list)) {
    fail(`${label} deve ser uma lista.`);
  }

  const items = [];

  for (const item of list) {
    if (typeof item !== "string") {
      fail(`${label} deve conter apenas textos.`);
    }

    const text = item.trim();

    if (text === "") continue;

    if (text.length > maxLength) {
      fail(`Cada item de ${label.toLowerCase()} deve ter no máximo ${maxLength} caracteres.`);
    }

    if (!items.includes(text)) {
      items.push(text);
    }
  }

  if (items.length < minItems) {
    fail(`Informe pelo menos ${minItems} item em ${label.toLowerCase()}.`);
  }

  if (items.length > maxItems) {
    fail(`${label} aceita no máximo ${maxItems} itens.`);
  }

  return items;
}

module.exports = {
  requireString,
  optionalString,
  requireEmail,
  requireNumber,
  requireId,
  requireStringArray,
};
