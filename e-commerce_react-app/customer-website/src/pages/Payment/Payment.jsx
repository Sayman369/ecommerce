import { useEffect, useState } from "react";
import { useLocation, useNavigate, Link, useParams } from "react-router-dom";
import api from "../../api/axios";
import "./Payment.css";

function Payment() {
  const [cart, setCart] = useState(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const { orderId } = useParams();

  const navigate = useNavigate();
  const location = useLocation();

  const shippingDetails = location.state?.formData;

  useEffect(() => {
    if (!shippingDetails) {
      navigate("/checkout");
      return;
    }

    const fetchCart = async () => {
      try {
        const { data } = await api.get("/api/cart");
        if (data.cartItems && data.cartItems.length > 0) {
          setCart(data.cartItems[0]);
        }
      } catch (error) {
        console.error("Error fetching cart for payment:", error);
      }
    };

    fetchCart();
  }, [shippingDetails, navigate]);

  const handleConfirmOrder = async () => {
    try {
      await api.post(`/api/payments/${orderId}`, {
        method: shippingDetails.paymentMethod,
      });

      setOrderSuccess(true);
    } catch (error) {
      console.error("Failed to place order:", error);
    }
  };

  if (orderSuccess) {
    return (
      <div className="checkout-container success-state">
        <h2>Thank you for your order!</h2>
        <Link to="/" className="continue-shopping-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  if (!cart) return null;

  const subtotal = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const shippingFee = subtotal > 500 ? 0 : 50.0;
  const totalBill = subtotal + shippingFee;

  return (
    <>
      <title>Payment</title>
      <div className="payment-container">
        <div className="payment-card-wrapper">
          <h1>Payment</h1>
          <p className="payment-subtitle">
            Finalize your order with Cash on Delivery
          </p>

          <section className="form-section">
            <h2>Payment Method</h2>
            <div className="payment-options">
              <label className={`payment-option active}`}>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={shippingDetails.paymentMethod === "cash"}
                  onChange={e=> {e}}//just for future to add more payment methods if needed ;)
                />
                <div className="option-details">
                  <span className="option-title">Cash</span>
                  <span className="option-desc">Pay with cash</span>
                </div>
              </label>
            </div>
          </section>

          <div className="order-review-section">
            <h3>Order Review</h3>
            <div className="review-row">
              <span>Subtotal:</span>
              <span>EGP {subtotal.toFixed(2)}</span>
            </div>
            <div className="review-row">
              <span>Shipping:</span>
              <span>
                {shippingFee === 0 ? "FREE" : `EGP ${shippingFee.toFixed(2)}`}
              </span>
            </div>
            <div className="review-row total-row">
              <span>Total Amount:</span>
              <span>EGP {totalBill.toFixed(2)}</span>
            </div>
          </div>

          <button onClick={handleConfirmOrder} className="confirm-order-btn">
            Confirm & Place Order (EGP {totalBill.toFixed(2)})
          </button>

          <Link to="/checkout" className="back-to-checkout">
            Go back to shipping details
          </Link>
        </div>
      </div>
    </>
  );
}

export default Payment;
