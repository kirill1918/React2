import { Tabs } from "../Tabs/Tabs";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RestaurantContainer } from "../restaurant/restaurant-container";
import { selectRestaurantIds } from "../../redux/entities/restaurantsSlice";

export const RestaurantTabs = () => {
     const restaurantIds = useSelector(selectRestaurantIds);
     const [id , setId] = useState(restaurantIds[0]);

 return (
    <div>
      <Tabs 
        restaurantIds={restaurantIds} 
        activeId={id}
        onSelect={setId}
      />
      
      <RestaurantContainer id={id} />
    </div>
  );
};


