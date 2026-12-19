import { use } from "react";
import { AuthContext } from "../Auth-context/auth";
import { ReviewContainer } from "./reviewContainer";

export const Reviews = ({ reviews }) => {
  const {user} = use(AuthContext);
  
  if (!user) {
    return null;
  }

  return (
    <div>
      <h3>Отзывы</h3>
      <ul>
        {reviews.map((reviewId) => (
          <li key={reviewId}>
            <ReviewContainer id = {reviewId} />
          </li>
        ))}
      </ul>
    </div>
  );
};