import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Favorites({
    favorites = [],
    addToCart,
    toggleFavorite
}) {
    return (
        <main className="page-container">

            <section className="section-heading">
                <h1>My Favourites ♡</h1>
                <p>Your saved products.</p>
            </section>

            {favorites.length === 0 ? (
                <div className="empty">

                    <h2>No favourites yet.</h2>

                    <Link
                        to="/products"
                        className="primary-btn"
                    >
                        Explore Products
                    </Link>

                </div>
            ) : (
                <div className="product-grid">

                    {favorites.map((product) => (
                        <ProductCard
                            key={product._id || product.id}
                            product={product}
                            addToCart={addToCart}
                            favorites={favorites}
                            toggleFavorite={toggleFavorite}
                        />
                    ))}

                </div>
            )}
        </main>
    );
}

export default Favorites;