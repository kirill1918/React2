import { useSelector } from "react-redux";
import { selectReviewById } from "../../redux/entities/reviewsSlice";
import { Review } from "./review";


export const ReviewContainer = ({ id }) => {
    const review = useSelector((state)=> selectReviewById(state , id));

    if(!review) {
        return null;
    }

    return <Review review={review}/>

}