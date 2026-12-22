const express = require('express');
const router = express.Router();
const productController = require("../controllers/products.controller");
const authMiddleware = require("../middlewares/authz.middleware")

router.post('/', authMiddleware("seller"), productController.createProduct);
router.get('/', authMiddleware("customer","seller"), productController.getAllProducts);
router.put('/:id', authMiddleware("seller"), productController.updateProduct);
router.delete('/:id', authMiddleware("seller"), productController.deleteProduct);

module.exports = router;
