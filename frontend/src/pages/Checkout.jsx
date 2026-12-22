import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { placeOrder } from "../services/shopService";

function Checkout({ cart, cartTotal, clearCart }) {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
        city: "",
        postalCode: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!localStorage.getItem("token")) {
            setError("Please login before placing an order.");
            return;
        }

        try {
            setLoading(true);

            const items = cart.map((item) => ({
                name: item.name || item.title,
                quantity: Number(item.quantity),
                price: Number(item.price)
            }));

            const invalidItem = items.some(
                (item) =>
                    !item.name ||
                    !Number.isInteger(item.quantity) ||
                    item.quantity < 1 ||
                    !Number.isFinite(item.price) ||
                    item.price < 0
            );

            if (invalidItem) {
                setError("Invalid product details in cart.");
                return;
            }

            const orderData = {
                items,
                totalAmount: Number(cartTotal)
            };

            console.log("Order Data:", orderData);

            await placeOrder(orderData);

            clearCart();

            alert("Order placed successfully!");

            navigate("/orders");

        } catch (err) {
            console.error("Order Error:", err);

            setError(
                err.message ||
                "Unable to place order."
            );

        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        return (
            <main className="empty">
                <h2>Your cart is empty.</h2>

                <Link
                    to="/products"
                    className="primary-btn"
                >
                    Shop Now
                </Link>
            </main>
        );
    }

    return (
        <main className="info-page">
            <h1>Checkout</h1>

            <p>
                Order total: ${Number(cartTotal).toFixed(2)}
            </p>

            {error && (
                <p className="auth-error">{error}</p>
            )}

            <form
                className="contact-form"
                onSubmit={handleSubmit}
            >
                <label>Full Name</label>
                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                />

                <label>Delivery Address</label>
                <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    required
                />

                <label>City</label>
                <input
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                />

                <label>Postal Code</label>
                <input
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleChange}
                    required
                />

                <button
                    className="buy-btn"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Placing Order..." : "Place Order"}
                </button>
            </form>
        </main>
    );
}

export default Checkout;