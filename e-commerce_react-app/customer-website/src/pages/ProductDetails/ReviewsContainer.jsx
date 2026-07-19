import Review from "./Review";

function ReviewsContainer({ reviews }) {
  return (
    <div className="reviews-container">
      <h3 className="reviews-container-header">Reviews</h3>
      {reviews.map((review) => {
        return <Review key={review._id} review={review} />;
      })}
    </div>
  );
}

export default ReviewsContainer;
