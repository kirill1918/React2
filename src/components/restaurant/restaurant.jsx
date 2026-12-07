import { Menu } from "../menu/menu";
import { ReviewForm } from "../ReviewForm/ReviewForm";
import { Reviews } from "../reviews/reviews";

export const Restaurant = ({restaurantData}) => {
    return (
        <div>
            <div>
                <h3>{restaurantData.name}</h3>
            </div>
            <div>
                <Menu menu = {restaurantData.menu}></Menu>
            </div>

            <div>
                <Reviews reviews = {restaurantData.reviews}></Reviews>
                <ReviewForm key = {restaurantData.id} />
            </div>
        </div>
    )
}