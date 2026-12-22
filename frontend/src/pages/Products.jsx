import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login to view products");
        }

        const response = await fetch(
          "http://localhost:8081/products",
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load products");
        }

        setProducts(data.data);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <p>Loading products...</p>;
  }

  if (error) {
    return (
      <div>
        <p style={{ color: "red" }}>{error}</p>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="products-container">
      <h2>Our Products</h2>

      {products.length === 0 ? (
        <p>No products available.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product._id}>

              <img
                src={product.image}
                alt={product.name}
                width="200"
                height="200"
              />

              <h3>{product.name}</h3>
              <p>Category: {product.category}</p>
              <p>₹{product.price}</p>
              <p>{product.description}</p>
              <p>Stock: {product.stock}</p>

              <Link to={`/products/${product._id}`}>
                View Details
              </Link>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Products;