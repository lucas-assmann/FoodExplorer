const { Router } = require("express");

const UsersController = require("../controllers/UsersController");
const Authentication = require("../middlewares/Authentication");

const usersController = new UsersController();

const usersRoutes = Router();

usersRoutes.post("/", usersController.create);
usersRoutes.get("/me", Authentication, usersController.show);
usersRoutes.put("/me", Authentication, usersController.update);

module.exports = usersRoutes;