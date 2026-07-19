function Review({ review }) {
  return (
    <div className="review-details">
      <div className="review-customer-container">
        <div className="review-customer">
          <p className="review-customer-name">{review.customer.name}</p>
        </div>
      </div>

      <div className="review-rating-container">
        <p className="review-rating">{review.rating.toFixed(1)} ⭐</p>
      </div>

      <div className="review-comment-container">
        <p className="review-comment-stock">{review.comment}</p>
      </div>
    </div>
  );
}

export default Review;
