import { useState, useEffect } from "react";
import api from "../../api/axios";
import "./Order.css";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const { data } = await api.get("/api/orders");
        setOrders(data.orders || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load your orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <>
    <title>Orders</title>
      <div className="orders-page">
        <h1>Order History</h1>

        {error && <div className="orders-error">{error}</div>}

        {loading ? (
          <p className="orders-loading">Loading your order history...</p>
        ) : orders.length === 0 ? (
          <p className="orders-empty">You haven't placed any orders yet.</p>
        ) : (
          <div className="orders-container">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-header">
                  <div>
                    <span className="order-number">
                      Order #{order._id.substring(18).toUpperCase()}
                    </span>
                    <span className="order-date">
                      {new Date(order.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <span
                    className={`status-tag ${order.status?.toLowerCase() || "pending"}`}
                  >
                    {order.status || "Pending"}
                  </span>
                </div>

                <div className="order-items">
                  {order.items?.map((item, idx) => (
                    <div key={idx} className="order-item-row">
                      <span>{item.product?.name || "Product"}</span>
                      <span className="qty-tag">x{item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <span>Total Amount:</span>
                  <strong>EGP {Number(order.totalPrice).toFixed(2)}</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default OrderHistory;
