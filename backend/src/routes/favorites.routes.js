const { Router } = require("express");

const FavoritesController = require("../controllers/FavoritesController");
const Authentication = require("../middlewares/Authentication");
const verifyUserAuthorization = require("../middlewares/verifyUserAuthorization");

const favoritesController = new FavoritesController();

const favoritesRoutes = Router();

favoritesRoutes.use(Authentication, verifyUserAuthorization("user"));

favoritesRoutes.get("/", favoritesController.index);
favoritesRoutes.put("/:dish_id", favoritesController.add);
favoritesRoutes.delete("/:dish_id", favoritesController.remove);

module.exports = favoritesRoutes;
