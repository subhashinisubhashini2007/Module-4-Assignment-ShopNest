
const express = require("express");
const app = express();
const cors = require("cors");
const dns = require("dns");

const { PORT } = require("./config/server.config");
const dbConnection = require("./config/dbConnection.config");

const productsRoute = require("./routes/products.route");
const authRoute = require("./routes/auth.route");
const ordersRoute = require("./routes/orders.route");

const errorHandler = require("./utils/errorHandler");

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/products", productsRoute);
app.use("/auth", authRoute);
app.use("/orders", ordersRoute);

// Error handling
app.use(errorHandler);

// Health Route
app.get("/health", (req, res) => {
    res.send("ShopNest API - Status: Running..");
});

dns.setServers(["8.8.8.8", "8.8.4.4"]);

// Connect to MongoDB, then start the server
const startServer = async () => {
    await dbConnection();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
