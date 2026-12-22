const productservice = require('../services/products.service');

const createProduct = async (req, res, next) => {
    try {
        const product = await productservice.createProduct(req.body);
        res.status(201).json({
            message: 'Product Added',
            product
        });
    } catch (err){
        next(err);
    }

};

const getAllProducts = async (req, res, next) => {
    try {
        const products = await productservice.getAllProducts();
        res.status(200).json({
            data: products
        });
    } catch (err) {
        next(err);
    }   
};

const updateProduct = async (req, res, next) => {
    try {
        const product = await productservice.updateProduct(req.params.id, req.body);

        if(!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        res.status(200).json({
            message: 'Product updated successfully',
            product
        });
    } catch (err) {
        next(err);
    }
};

const deleteProduct = async (req, res, next) => {
    try {
        const product = await productservice.deleteProduct(req.params.id);
        if(!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }
        res.status(200).json({
            message: 'Product deleted successfully'
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    updateProduct,
    deleteProduct
};
