const Order = require("../models/orders.model");

const createOrder = async (req, res, next) => {
    try {
        const { items } = req.body;

        if (!Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Order must contain at least one item"
            });
        }

        const orderItems = items.map((item) => ({
            name: item.name || item.title,
            quantity: Number(item.quantity),
            price: Number(item.price)
        }));

        const invalidItem = orderItems.some(
            (item) =>
                !item.name ||
                !Number.isInteger(item.quantity) ||
                item.quantity < 1 ||
                !Number.isFinite(item.price) ||
                item.price < 0
        );

        if (invalidItem) {
            return res.status(400).json({
                message: "Invalid product name, quantity or price"
            });
        }

        const totalAmount = orderItems.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );

        const order = await Order.create({
            userId: req.user.id || req.user._id,
            items: orderItems,
            totalAmount
        });

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        next(error);
    }
};

const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({
            userId: req.user.id || req.user._id
        }).populate("userId", "username email");

        res.status(200).json(orders);

    } catch (error) {
        next(error);
    }
};

const updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        if (!["pending", "shipped", "delivered"].includes(status)) {
            return res.status(400).json({
                message: "Invalid order status"
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json({
            message: "Order status updated",
            order
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createOrder,
    getMyOrders,
    updateOrderStatus
};