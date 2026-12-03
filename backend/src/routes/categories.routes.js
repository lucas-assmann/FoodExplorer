const { Router } = require("express");

const CategoriesController = require("../controllers/CategoriesController");
const Authentication = require("../middlewares/Authentication");

const categoriesController = new CategoriesController();

const categoriesRoutes = Router();

categoriesRoutes.get("/", Authentication, categoriesController.index);

module.exports = categoriesRoutes;
