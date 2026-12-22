const express = require("express");
const router = express.Router();

const {
    createOrder,
    getMyOrders,
    updateOrderStatus
} = require("../controllers/orders.controller");

const authMiddleware = require("../middlewares/authz.middleware");

router.post("/", authMiddleware(), createOrder);

router.get("/my", authMiddleware(), getMyOrders);

router.put(
    "/:id/status",
    authMiddleware("seller"),
    updateOrderStatus
);

module.exports = router;