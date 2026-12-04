const { request, PNG } = require("./helpers");

const DEFAULT_DISH = {
  name: "Salada Ravanello",
  description: "Rabanetes e folhas verdes.",
  price: "25.5",
  category_id: "1",
  ingredients: ["rabanete", "alface"],
};

// POST /dishes em multipart, como o front envia (ingredients[] repetido e a foto).
// photo: false para não enviar foto, ou { buffer, filename, contentType } para trocar a padrão.
function createDish(token, overrides = {}, { photo } = {}) {
  const dish = { ...DEFAULT_DISH, ...overrides };
  let req = request.post("/dishes").set("Authorization", `Bearer ${token}`);

  if (photo !== false) {
    const file = photo ?? { buffer: PNG, filename: "prato.png", contentType: "image/png" };
    req = req.attach("photo", file.buffer, { filename: file.filename, contentType: file.contentType });
  }

  for (const [key, value] of Object.entries(dish)) {
    if (key === "ingredients" && Array.isArray(value)) {
      value.forEach(item => { req = req.field("ingredients[]", item); });
    } else {
      req = req.field(key, value);
    }
  }

  return req;
}

module.exports = { createDish, DEFAULT_DISH };
