import { Link, useNavigate } from "react-router-dom";

function ProductCard({
    product,
    addToCart,
    favorites = [],
    toggleFavorite
}) {
    const navigate = useNavigate();

    const productId = product._id || product.id;

    const isFavorite = favorites.some(
        (item) => (item._id || item.id) === productId
    );

    const buyNow = () => {
        addToCart(product);
        navigate("/cart");
    };

    return (
        <article className="product-card">

            <button
                className={`favorite-btn ${
                    isFavorite ? "active" : ""
                }`}
                onClick={() => toggleFavorite(product)}
                aria-label="Toggle favourite"
            >
                {isFavorite ? "♥" : "♡"}
            </button>

            <Link to={`/products/${productId}`}>
                <div className="product-image">
                    <img
                        src={product.image}
                        alt={product.title}
                    />
                </div>
            </Link>

            <div className="product-info">

                <span className="category">
                    {product.category}
                </span>

                <Link to={`/products/${productId}`}>
                    <h3>{product.title}</h3>
                </Link>

                <p className="rating">
                    ⭐ {product.rating?.rate ?? "N/A"}
                </p>

                <p className="price">
                    ${Number(product.price).toFixed(2)}
                </p>

                <div className="card-actions">

                    <button
                        className="cart-btn"
                        onClick={() => addToCart(product)}
                    >
                        Add to Cart
                    </button>

                    <button
                        className="buy-btn"
                        onClick={buyNow}
                    >
                        Buy Now
                    </button>

                </div>
            </div>
        </article>
    );
}

export default ProductCard;