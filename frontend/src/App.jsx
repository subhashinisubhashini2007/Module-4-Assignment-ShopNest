import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import { getProducts } from "./services/shopService";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Favorites from "./pages/Favorites";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import Orders from "./pages/Orders";

const getId = (item) => item._id || item.id;

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("shopnest-cart")
            ) || [];
        } catch {
            return [];
        }
    });

    const [favorites, setFavorites] = useState(() => {
        try {
            return JSON.parse(
                localStorage.getItem("shopnest-favorites")
            ) || [];
        } catch {
            return [];
        }
    });

    // Fetch products from the backend
    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                setProducts([]);
                return;
            }

            const response = await getProducts();
            const data = response.data;

            const list = Array.isArray(data)
                ? data
                : data.products || data.data || [];

            setProducts(Array.isArray(list) ? list : []);

        } catch (err) {
            console.error(err);
            setProducts([]);
            setError(err.message || "Unable to load products.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // Save cart in localStorage
    useEffect(() => {
        localStorage.setItem(
            "shopnest-cart",
            JSON.stringify(cart)
        );
    }, [cart]);

    // Save favorites in localStorage
    useEffect(() => {
        localStorage.setItem(
            "shopnest-favorites",
            JSON.stringify(favorites)
        );
    }, [favorites]);

    // Add product to cart
    const addToCart = (product) => {
        setCart((oldCart) => {
            const id = getId(product);

            const found = oldCart.find(
                (item) => getId(item) === id
            );

            if (found) {
                return oldCart.map((item) =>
                    getId(item) === id
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }
                        : item
                );
            }

            return [
                ...oldCart,
                { ...product, quantity: 1 }
            ];
        });
    };

    // Update cart quantity
    const updateQuantity = (id, quantity) => {
        setCart((oldCart) =>
            quantity <= 0
                ? oldCart.filter(
                    (item) => getId(item) !== id
                )
                : oldCart.map((item) =>
                    getId(item) === id
                        ? { ...item, quantity }
                        : item
                )
        );
    };

    // Remove product from cart
    const removeFromCart = (id) => {
        setCart((oldCart) =>
            oldCart.filter(
                (item) => getId(item) !== id
            )
        );
    };

    // Add or remove favorites
    const toggleFavorite = (product) => {
        setFavorites((oldFavorites) => {
            const id = getId(product);

            const exists = oldFavorites.some(
                (item) => getId(item) === id
            );

            return exists
                ? oldFavorites.filter(
                    (item) => getId(item) !== id
                )
                : [...oldFavorites, product];
        });
    };

    const clearCart = () => setCart([]);

    const cartCount = cart.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const cartTotal = cart.reduce(
        (sum, item) =>
            sum + Number(item.price) * item.quantity,
        0
    );

    const sharedProps = {
        products,
        loading,
        error,
        cart,
        favorites,
        cartCount,
        cartTotal,
        addToCart,
        updateQuantity,
        removeFromCart,
        toggleFavorite,
        clearCart,
        fetchProducts
    };

    return (
        <>
            <Navbar
                cartCount={cartCount}
                favoriteCount={favorites.length}
            />

            <Routes>
                <Route
                    path="/"
                    element={
                        <Home
                            {...sharedProps}
                            products={products.slice(0, 4)}
                        />
                    }
                />

                <Route
                    path="/products"
                    element={<Products {...sharedProps} />}
                />

               <Route
                    path="/products/:id"
                    element={
                      <ProductDetails
                        products={products}
                        loading={loading}
                        addToCart={addToCart}
                        favorites={favorites}
                        toggleFavorite={toggleFavorite}
                      />
                     }
              />

                <Route
                    path="/cart"
                    element={<Cart {...sharedProps} />}
                />

                <Route
                    path="/favorites"
                    element={<Favorites {...sharedProps} />}
                />

                <Route
                    path="/checkout"
                    element={<Checkout {...sharedProps} />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />

                <Route
                    path="/contact"
                    element={<Contact />}
                />

                <Route
                    path="/login"
                    element={<Login fetchProducts={fetchProducts} />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/orders"
                    element={<Orders />}
                />

                <Route
                    path="*"
                    element={
                        <h2 className="empty">
                            404 - Page Not Found
                        </h2>
                    }
                />
            </Routes>

            <Footer />
        </>
    );
}

export default App;