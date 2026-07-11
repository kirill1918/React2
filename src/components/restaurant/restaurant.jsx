import { Menu } from "../menu/menu";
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
            </div>
        </div>
    )
}