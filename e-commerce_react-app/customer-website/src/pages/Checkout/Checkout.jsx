import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./Checkout.css";

function Checkout() {
  const [cart, setCart] = useState(null);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "cash",
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCartSummary = async () => {
      try {
        const { data } = await api.get("/api/cart");
        if (data.cartItems && data.cartItems.length > 0) {
          console.log(data.cartItems[0]);
          setCart(data.cartItems[0]);
        }
      } catch (error) {
        console.error("Error fetching cart summary for checkout:", error);
      }
    };
    fetchCartSummary();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/api/orders", {
        shippingAddress: formData.address,
      });

      navigate(`/payment/${response.data.order._id}`, { state: { formData } });
    } catch (error) {
      console.error("Error placing order:", error);
      console.error("Failed to place order. Please try again.");
    }
  };

  if (!cart || cart.items.length === 0) {
    return (
      <div className="checkout-container empty-checkout">
        <h2>Your cart is empty</h2>
        <p>Add some items to your cart before checking out.</p>
        <Link to="/" className="continue-shopping-btn">
          Go to Shop
        </Link>
      </div>
    );
  }

  const subtotal = cart.items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  const shippingFee = subtotal > 500 ? 0 : 50.0;
  const totalBill = subtotal + shippingFee;

  return (
    <>
      <title>Checkout</title>
      <div className="checkout-container">
        <header className="checkout-header">
          <h1>Secure Checkout</h1>
          <Link to="/cart" className="back-to-cart">
            Back to Cart
          </Link>
        </header>

        <div className="checkout-grid">
          <form onSubmit={handlePlaceOrder} className="checkout-form">
            <section className="form-section">
              <h2>Shipping Details</h2>
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Sandy Maged"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="sandy@gmail.com"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="01204028742"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="address">Shipping Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  required
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="20 Alassal St, Assiut"
                />
              </div>
            </section>

            <button type="submit" className="place-order-btn">
              {`Proceed to payment`}
            </button>
          </form>

          <div className="checkout-summary-column">
            <div className="checkout-summary-card">
              <h2>Items in Order</h2>
              <div className="summary-items-list">
                {cart.items.map((item) => (
                  <div key={item.product._id} className="summary-item-row">
                    <div className="item-info">
                      <span className="item-qty">{item.quantity}x</span>
                      <span className="item-name">{item.product.name}</span>
                    </div>
                    <span className="item-price-sum">
                      EGP {(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <hr className="summary-divider" />

              <div className="summary-totals">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>EGP {subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping Fee</span>
                  <span>
                    {shippingFee === 0
                      ? "FREE"
                      : `EGP ${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <hr className="summary-divider" />
                <div className="summary-row total-row">
                  <span>Total Bill</span>
                  <span>EGP {totalBill.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Checkout;
