const productsmodel = require('../models/products.model');

const createProduct = async (data) => {
    return await productsmodel.create(data);
};

const getAllProducts = async () => {
    return await productsmodel.find();
};

const updateProduct = async (id, data) => {
    return await productsmodel.findByIdAndUpdate(id, data, { new: true, runValidators: true});
};

const deleteProduct = async (id) => {
    return await productsmodel.findByIdAndDelete(id);
};

module.exports = {
    createProduct,
    getAllProducts, 
    updateProduct,
    deleteProduct
};
