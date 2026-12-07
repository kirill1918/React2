import { ReviewForm } from "../ReviewForm/ReviewForm";

export const Reviews = ({ reviews }) => {
  return (
    <div>
      <h3>Отзывы</h3>
      <ul>
        {reviews.map((review) => (
          <li key={review.id}>{review.text}</li>
        ))}
      </ul>
      <ReviewForm />
    </div>
  );
};
