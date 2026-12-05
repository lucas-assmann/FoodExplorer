const { Router } = require("express");

const OrdersController = require("../controllers/OrdersController");
const Authentication = require("../middlewares/Authentication");
const verifyUserAuthorization = require("../middlewares/verifyUserAuthorization");

const ordersController = new OrdersController();

const ordersRoutes = Router();

ordersRoutes.use(Authentication);

ordersRoutes.post("/", verifyUserAuthorization("user"), ordersController.create);
ordersRoutes.post("/quote", verifyUserAuthorization("user"), ordersController.quote);
ordersRoutes.get("/", ordersController.index);
ordersRoutes.patch("/:id/status", verifyUserAuthorization("admin"), ordersController.updateStatus);

module.exports = ordersRoutes;
