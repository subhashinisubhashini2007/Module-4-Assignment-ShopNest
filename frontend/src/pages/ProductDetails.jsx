import { useParams, Link, useNavigate } from "react-router-dom";

function ProductDetails({
  products,
  loading,
  addToCart,
  favorites,
  toggleFavorite
}) {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(
    (item) => String(item._id || item.id) === String(id)
  );

  if (loading) {
    return <p className="status">Loading product...</p>;
  }

  if (!product) {
    return (
      <div className="status">
        <h2>Product Not Found</h2>
        <Link to="/products">Back to Products</Link>
      </div>
    );
  }

  const isFavorite = favorites.some(
    (item) =>
      String(item._id || item.id) ===
      String(product._id || product.id)
  );

  const handleBuyNow = () => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <div className="product-details">

      <div className="product-details-image">
        <img
          src={product.image || "https://placehold.co/500x400?text=Product"}
          alt={product.name || product.title || "Product"}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              "https://placehold.co/500x400?text=Product+Image";
          }}
        />
      </div>

      <div className="product-details-info">

        <h1>{product.name || product.title}</h1>

        <p className="category">
          {product.category}
        </p>

        <p className="rating">
          ⭐ {product.rating || "N/A"}
        </p>

        <h2 className="price">
          ${Number(product.price).toFixed(2)}
        </h2>

        <p className="description">
          {product.description}
        </p>

        <p className="stock">
          Stock: {product.stock}
        </p>

        <div className="product-actions">

          <button
            className="btn-primary"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>

          <button
            className="btn-favorite"
            onClick={() => toggleFavorite(product)}
          >
            {isFavorite
              ? "♥ Remove Favourite"
              : "♡ Add Favourite"}
          </button>

          <button
            className="btn-primary"
            onClick={handleBuyNow}
          >
            Buy Now
          </button>

        </div>

      </div>

    </div>
  );
}

export default ProductDetails;