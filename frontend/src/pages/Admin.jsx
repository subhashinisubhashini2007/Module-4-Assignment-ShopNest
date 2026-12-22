import { useEffect, useState } from "react";

import {
    createProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus
} from "../services/shopService";

const initialProduct = {
    title: "",
    price: "",
    category: "",
    description: "",
    image: ""
};

function Admin({ products = [], fetchProducts }) {
    const [product, setProduct] = useState(initialProduct);
    const [editId, setEditId] = useState("");
    const [message, setMessage] = useState("");

    const [orderId, setOrderId] = useState("");
    const [status, setStatus] = useState("pending");

    const role = localStorage.getItem("role");

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = {
                ...product,
                price: Number(product.price)
            };

            if (editId) {
                await updateProduct(editId, data);
                setMessage("Product updated successfully.");
            } else {
                await createProduct(data);
                setMessage("Product added successfully.");
            }

            setProduct(initialProduct);
            setEditId("");

            await fetchProducts();

        } catch (err) {
            setMessage(
                err.response?.data?.message ||
                "Unable to save product."
            );
        }
    };

    const handleEdit = (item) => {
        setEditId(item._id || item.id);

        setProduct({
            title: item.title || "",
            price: item.price ?? "",
            category: item.category || "",
            description: item.description || "",
            image: item.image || ""
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this product?")) return;

        try {
            await deleteProduct(id);

            setMessage("Product deleted successfully.");

            if (editId === id) {
                setEditId("");
                setProduct(initialProduct);
            }

            await fetchProducts();

        } catch (err) {
            setMessage(
                err.response?.data?.message ||
                "Unable to delete product."
            );
        }
    };

    const handleStatus = async (e) => {
        e.preventDefault();

        try {
            await updateOrderStatus(orderId, status);
            setMessage("Order status updated successfully.");
            setOrderId("");

        } catch (err) {
            setMessage(
                err.response?.data?.message ||
                "Unable to update order status."
            );
        }
    };

    if (role !== "admin") {
        return <h2 className="empty">Access denied</h2>;
    }

    return (
        <main className="page-container">

            <h1>Admin Dashboard</h1>

            {message && <p>{message}</p>}

            <h2>
                {editId ? "Edit Product" : "Add Product"}
            </h2>

            <form
                className="contact-form"
                onSubmit={handleSubmit}
            >

                <label>Product Title</label>

                <input
                    name="title"
                    value={product.title}
                    onChange={handleChange}
                    required
                />

                <label>Price</label>

                <input
                    name="price"
                    type="number"
                    min="0"
                    step="0.01"
                    value={product.price}
                    onChange={handleChange}
                    required
                />

                <label>Category</label>

                <input
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    required
                />

                <label>Description</label>

                <textarea
                    name="description"
                    value={product.description}
                    onChange={handleChange}
                />

                <label>Image URL</label>

                <input
                    name="image"
                    type="url"
                    value={product.image}
                    onChange={handleChange}
                    required
                />

                <button
                    className="buy-btn"
                    type="submit"
                >
                    {editId ? "Update Product" : "Add Product"}
                </button>

                {editId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditId("");
                            setProduct(initialProduct);
                        }}
                    >
                        Cancel Edit
                    </button>
                )}

            </form>

            <h2>Manage Products</h2>

            <div className="product-grid">

                {products.map((item) => {
                    const id = item._id || item.id;

                    return (
                        <article
                            className="product-card"
                            key={id}
                        >
                            <div className="product-image">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                />
                            </div>

                            <div className="product-info">

                                <h3>{item.title}</h3>

                                <p>
                                    ${Number(item.price).toFixed(2)}
                                </p>

                                <div className="card-actions">

                                    <button
                                        className="cart-btn"
                                        onClick={() => handleEdit(item)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="buy-btn"
                                        onClick={() => handleDelete(id)}
                                    >
                                        Delete
                                    </button>

                                </div>
                            </div>
                        </article>
                    );
                })}

            </div>

            <h2>Update Order Status</h2>

            <form
                className="contact-form"
                onSubmit={handleStatus}
            >

                <label>Order ID</label>

                <input
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    required
                />

                <label>Status</label>

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                >
                    <option value="pending">Pending</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                </select>

                <button className="buy-btn" type="submit">
                    Update Status
                </button>

            </form>

        </main>
    );
}

export default Admin;