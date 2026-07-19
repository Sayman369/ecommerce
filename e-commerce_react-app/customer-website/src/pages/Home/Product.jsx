import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";
import api from "../../api/axios";

function Product({ product }) {
  const imagePath = `${import.meta.env.VITE_BACKEND_BASEURL}/${product.image}`;
  const [quantity, setQuantity] = useState(1);
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleIncrement = (e) => {
    e.preventDefault();
    if (quantity < product.stock) {
      setQuantity((val) => val + 1);
    }
  };

  const handleDecrement = (e) => {
    e.preventDefault();
    if (quantity > 1) {
      setQuantity((val) => val - 1);
    }
  };

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      navigate("/login");
    }

    try {
      await api.post("/api/cart/items", {
        items: {
          product: product._id,
          quantity: quantity,
          price: product.price,
        },
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Link
      to={`/products/${product._id}`}
      key={product._id}
      className="product-container"
    >
      <div className="product-image-container">
        <img className="product-image" src={imagePath} alt={product.name} />
      </div>

      <div className="product-details">
        <div className="product-name-container">
          <p className="product-name">{product.name}</p>
        </div>

        <div className="product-price-container">
          <p className="product-price">
            <span className="product-price-currency">EGP</span>{" "}
            <span className="product-price-label">
              {product.price?.toFixed(2)}
            </span>
          </p>
        </div>

        <div className="product-stock-container">
          <p className="product-stock">
            <span className="product-stock-left">{product.stock}</span>{" "}
            <span className="product-stock-text">left in stock</span>
          </p>
        </div>

        <div className="product-actions-container">
          <div className="quantity-counter">
            <button
              type="button"
              className="counter-btn minus"
              onClick={handleDecrement}
              disabled={quantity <= 1}
            >
              -
            </button>
            <span className="counter-value">{quantity}</span>
            <button
              type="button"
              className="counter-btn plus"
              onClick={handleIncrement}
              disabled={quantity >= product.stock}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="product-add-to-cart-button"
            onClick={handleAddToCart}
          >
            Add to cart
          </button>
        </div>
      </div>
    </Link>
  );
}

export default Product;
