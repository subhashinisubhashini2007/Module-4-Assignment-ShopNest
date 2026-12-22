import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "../services/shopService";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();

        const orderList = Array.isArray(data)
          ? data
          : data?.orders || data?.data || [];

        setOrders(Array.isArray(orderList) ? orderList : []);
      } catch (err) {
        setMessage(
          err.message || "Unable to load orders. Please login."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <p className="status">Loading orders...</p>;
  }

  return (
    <main className="page-container">
      <h1>My Orders</h1>

      {message && <p className="status">{message}</p>}

      {orders.length === 0 && !message && (
        <div className="empty">
          <h2>No orders found.</h2>

          <Link to="/products" className="primary-btn">
            Start Shopping
          </Link>
        </div>
      )}

      {orders.map((order) => (
        <div className="cart-item" key={order._id}>
          <div className="cart-item-info">
            <h3>Order ID: {order._id}</h3>

            <p>Status: {order.status}</p>

            {order.items?.map((item, index) => (
              <p key={index}>
                {item.name || item.product?.name || "Product"}
                {" × "}
                {item.quantity}
                {" — "}
                ${Number(item.price || 0).toFixed(2)}
              </p>
            ))}

            <h3>
              Total: ${Number(order.totalAmount || 0).toFixed(2)}
            </h3>
          </div>
        </div>
      ))}
    </main>
  );
}

export default Orders;