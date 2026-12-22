import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Home({
    products = [],
    loading,
    error,
    addToCart,
    favorites = [],
    toggleFavorite
}) {
    return (
        <main>

            <section className="hero">

                <div className="hero-content">

                    <p className="eyebrow">
                        WELCOME TO SHOPNEST
                    </p>

                    <h1>Find your next favourite thing.</h1>

                    <p>
                        Discover fashion, accessories and everyday
                        essentials in one convenient place.
                    </p>

                    <Link
                        to="/products"
                        className="primary-btn"
                    >
                        Shop Now →
                    </Link>

                </div>
            </section>

            <section className="features">

                <div>
                    <h3>Easy Shopping</h3>
                    <p>Browse products with ease.</p>
                </div>

                <div>
                    <h3>Save Favourites</h3>
                    <p>Keep your favourite items together.</p>
                </div>

                <div>
                    <h3>Simple Cart</h3>
                    <p>Manage your shopping cart easily.</p>
                </div>

            </section>

            <section className="page-container">

                <div className="section-heading">

                    <p className="eyebrow">
                        HANDPICKED FOR YOU
                    </p>

                    <h2>Featured Products</h2>

                    <Link
                        to="/products"
                        className="view-all"
                    >
                        Browse all products
                    </Link>

                </div>

                {loading ? (
                    <p className="status">Loading products...</p>
                ) : error ? (
                    <p className="status">{error}</p>
                ) : products.length > 0 ? (
                    <div className="product-grid">

                        {products.map((product) => (
                            <ProductCard
                                key={product._id || product.id}
                                product={product}
                                addToCart={addToCart}
                                favorites={favorites}
                                toggleFavorite={toggleFavorite}
                            />
                        ))}

                    </div>
                ) : (
                    <p className="status">
                        No products available.
                    </p>
                )}

                <div className="home-bottom">

                    <h2>Ready to discover more?</h2>

                    <Link
                        to="/products"
                        className="primary-btn"
                    >
                        Explore All Products
                    </Link>

                </div>

            </section>

        </main>
    );
}

export default Home;