const express = require("express");
const router = express.Router();

const orderController = require("../controllers/orderCrontroller");
router.post("/orders", orderController.addOrder);
router.get("/orders/all", orderController.getAllOrders);
router.put("/orders/:id/status", orderController.updateOrderStatus);
router.delete("/orders/:id", orderController.deleteOrder);

module.exports = router;
