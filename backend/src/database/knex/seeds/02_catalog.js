require("dotenv").config({ quiet: true });

const fs = require("fs");
const path = require("path");
const { UPLOADS_FOLDER } = require("../../../configs/upload");

const SEED_IMAGES_FOLDER = path.resolve(__dirname, "..", "..", "seed-images");

const CATEGORIES = [
  { id: 1, name: "Refeições" },
  { id: 2, name: "Sobremesas" },
  { id: 3, name: "Bebidas" },
];

const DISHES = [
  {
    name: "Salada Ravanello",
    category_id: 1,
    price: 25.0,
    image: "salada-ravanello.png",
    description: "Rabanetes, folhas verdes e molho agridoce salpicados com gergelim. O pão naan dá um toque especial.",
    ingredients: ["rabanete", "folhas verdes", "pão naan", "gergelim"],
  },
  {
    name: "Spaguetti Gambe",
    category_id: 1,
    price: 79.97,
    image: "spaguetti-gambe.png",
    description: "Massa fresca com camarões e pesto.",
    ingredients: ["massa fresca", "camarão", "pesto"],
  },
  {
    name: "Torradas de Parma",
    category_id: 1,
    price: 25.97,
    image: "torradas-de-parma.png",
    description: "Presunto de parma e rúcula em um pão com fermentação natural.",
    ingredients: ["presunto de parma", "rúcula", "pão de fermentação natural"],
  },
  {
    name: "Peachy Pastrie",
    category_id: 2,
    price: 32.97,
    image: "peachy-pastrie.png",
    description: "Delicioso folheado de pêssego com folhas de hortelã.",
    ingredients: ["massa folhada", "pêssego", "hortelã"],
  },
  {
    name: "Macarons",
    category_id: 2,
    price: 79.97,
    image: "macarons.png",
    description: "Farinha de amêndoas, manteiga, claras e açúcar.",
    ingredients: ["farinha de amêndoas", "manteiga", "claras", "açúcar"],
  },
  {
    name: "Prugna Pie",
    category_id: 2,
    price: 79.97,
    image: "prugna-pie.png",
    description: "Torta de ameixa com massa amanteigada, polvilho em açúcar.",
    ingredients: ["ameixa", "massa amanteigada", "açúcar"],
  },
  {
    name: "Espresso",
    category_id: 3,
    price: 15.97,
    image: "espresso.png",
    description: "Café cremoso feito na temperatura e pressões perfeitas.",
    ingredients: ["café"],
  },
  {
    name: "Suco de Maracujá",
    category_id: 3,
    price: 13.97,
    image: "suco-de-maracuja.png",
    description: "Suco de maracujá gelado, cremoso, docinho.",
    ingredients: ["maracujá", "água", "açúcar"],
  },
];

// Recria o catálogo de demonstração: categorias, pratos, ingredientes e fotos.
// Depende do admin criado por 01_demo_admin.js.
exports.seed = async function (knex) {
  const adminEmail = process.env.DEMO_ADMIN_EMAIL?.trim().toLowerCase();
  const admin = adminEmail && (await knex("users").where({ email: adminEmail }).first());

  if (!admin) {
    throw new Error("Admin de demonstração não encontrado. Rode o seed completo com npm run seed.");
  }

  await knex("ingredients").del();
  await knex("dishes").del();
  await knex("category").del();

  await knex("category").insert(CATEGORIES);

  await fs.promises.mkdir(UPLOADS_FOLDER, { recursive: true });

  for (const dish of DISHES) {
    const photo = `seed-${dish.image}`;

    await fs.promises.copyFile(
      path.resolve(SEED_IMAGES_FOLDER, dish.image),
      path.resolve(UPLOADS_FOLDER, photo)
    );

    const [dishId] = await knex("dishes").insert({
      name: dish.name,
      description: dish.description,
      price: dish.price,
      category_id: dish.category_id,
      photo,
      user_id: admin.id,
    });

    await knex("ingredients").insert(
      dish.ingredients.map(name => ({ name, dishes_id: dishId, user_id: admin.id }))
    );
  }
};
