import { useState, useEffect } from "react";
import api from "../../api/axios";
import { useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuth";

import ReviewsContainer from "./ReviewsContainer";
import "./ProductDetails.css";

function ProductDetails() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviews, setReview] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      await api
        .get(`/api/products/${id}`)
        .then((response) => {
          setProduct(response.data.product);
        })
        .catch((error) => {
          console.error("Error fetching product:", error);
        });
    };

    fetchProduct();
  }, [id]);

  useEffect(() => {
    const fetchReviews = async () => {
      api
        .get(`/api/products/${id}/reviews`)
        .then((response) => {
          setReview(response.data);
        })
        .catch((error) => {
          console.error("Error fetching reviews:", error);
        });
    };

    fetchReviews();
  }, [id]);

  let productImagePath;
  let categoryImagePath;
  if (product) {
    productImagePath = `${import.meta.env.VITE_BACKEND_BASEURL}/${product.image}`;
    categoryImagePath = `${import.meta.env.VITE_BACKEND_BASEURL}/${product.category.image}`;
  }

  const [quantity, setQuantity] = useState(1);

  const handleIncrement = async () => {
    if (quantity < product.stock) {
      setQuantity((val) => val + 1);
    }
  };

  const handleDecrement = async () => {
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
    <>
      <title>{product?.name}</title>

      <div className="product-details-container">
        {product ? (
          <>
            <div className="product-details-image-container">
              <img className="product-details-image" src={productImagePath} />
            </div>
            <div className="product-details-info">
              <h1 className="product-title">{product.name}</h1>
              <p className="product-rating-badge">
                {reviews?.avergeRating.toFixed(1)
                  ? reviews?.avergeRating.toFixed(1)
                  : "No ratings yet"}{" "}
                ⭐
              </p>

              <p className="product-stock-status">
                {product.stock}
                <span className="product-stock-text"> left in stock</span>
              </p>
              <p className="product-price-tag">
                <span className="product-price-currency">EGP</span>{" "}
                {product.price?.toFixed(2)}
              </p>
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
              <div className="product-category-container">
                <h3 className="product-category">Category</h3>
                <div className="product-category-image-container">
                  <img
                    className="product-category-image"
                    src={categoryImagePath}
                  />
                </div>
                <p className="product-category-text">{product.category.name}</p>
              </div>

              <div className="product-description-container">
                <h3 className="product-description-header">Description</h3>
                <p className="product-description-text">
                  {product.description}
                </p>
              </div>
            </div>
          </>
        ) : (
          <>
            <p className="product-not-found">Product not found or deleted</p>
          </>
        )}
      </div>
      {reviews?.reviews && <ReviewsContainer reviews={reviews?.reviews} />}
    </>
  );
}

export default ProductDetails;
