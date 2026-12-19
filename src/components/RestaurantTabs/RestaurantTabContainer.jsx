import { useSelector } from "react-redux";
import { selectRestaurantById } from "../../redux/entities/restaurantsSlice";
import { Button } from "../app/button/button";

export const RestaurantTabContainer = ({id , onClick}) => {
    const restaurant = useSelector((state) => selectRestaurantById(state , id));

    if(!restaurant) {
        return null;
    }

     return (
    <Button onClick={() => onClick(id)}>
      {restaurant.name}
    </Button>
  );
}