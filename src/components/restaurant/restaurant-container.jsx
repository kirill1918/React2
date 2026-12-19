import { useSelector } from "react-redux";
import { selectRestaurantById } from '../../redux/entities/restaurantsSlice';
import { Restaurant } from "./restaurant";

export const RestaurantContainer = ({ id }) => {
    const restaurant = useSelector((state) => selectRestaurantById(state , id));
        if(!restaurant) {
            return null
        }

        return <Restaurant restaurantData={restaurant} />;
}