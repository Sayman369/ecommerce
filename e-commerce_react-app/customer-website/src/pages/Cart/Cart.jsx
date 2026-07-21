import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import "./Cart.css";

function Cart() {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const fetchCart = async () => {
    try {
      const { data } = await api.get("/api/cart");

      if (data.cartItems && data.cartItems.length > 0) {
        setCart(data.cartItems[0]);
      } else {
        setCart(null);
      }
    } catch (error) {
      console.error("Error fetching cart:", error);
      setCart(null);
    }
  };

  useEffect(() => {
    const cartFetching = async () => {
      await fetchCart();
    };

    cartFetching();
  }, []);

  const updateQuantity = async (product, newQuantity) => {
    // if (newQuantity < 1) return;
    try {
      await api.put(`/api/cart/items/${product}`, {
        quantity: newQuantity,
      });
      await fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const removeItem = async (product) => {
    try {
      await api.delete(`/api/cart/items/${product}`);
      await fetchCart();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const handleCheckout = () => {
    navigate("/checkout");
  };

  if (!cart || cart.items.length == 0) {
    return (
      <>
        <title>Cart</title>
        <div className="cart-container empty-cart">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" className="continue-shopping">
            Continue Shopping
          </Link>
        </div>
      </>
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
      <title>Cart</title>
      <div className="cart-container">
        <div className="cart-header">
          <h1>Shopping Cart</h1>
        </div>
        <div className="cart-grid">
          <div className="cart-items">
            {cart.items.map((item) => (
              <div key={item.product._id} className="cart-item-card">
                <img
                  src={`${import.meta.env.VITE_BACKEND_BASEURL}/${item.product.image}`}
                  alt={item.product.name}
                />
                <div className="item-details">
                  <h3>{item.product.name}</h3>
                  <p className="item-price">EGP {item.price.toFixed(2)}</p>
                </div>

                <div className="cart-controls">
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.product._id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <span className="counter-value">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(item.product._id, item.quantity + 1)
                    }
                    disabled={item.quantity >= item.product.stock}
                  >
                    +
                  </button>
                </div>
                <button
                  className="remove-btn"
                  type="button"
                  onClick={() => removeItem(item.product._id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <hr className="summary-divider" />

            <div className="summary-row">
              <span>Subtotal</span>
              <span>EGP {subtotal.toFixed(2)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping Fee</span>
              <span>
                {shippingFee === 0 ? "FREE" : `EGP ${shippingFee.toFixed(2)}`}
              </span>
            </div>

            <hr className="summary-divider" />

            <div className="summary-row total-row">
              <span>Total</span>
              <span>EGP {totalBill.toFixed(2)}</span>
            </div>

            <button
              className="checkout-btn"
              type="button"
              onClick={handleCheckout}
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
