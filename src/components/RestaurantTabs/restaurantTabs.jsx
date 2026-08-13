import { Tabs } from "../Tabs/Tabs";
import { useState } from "react";
import { Restaurant } from "../restaurant/restaurant";
import { restaurants } from "../../mock/mock"

export const RestaurantTabs = () => {
    const [id , setId] = useState(restaurants[0].id);
    const currentRest = restaurants.find(restaurant => restaurant.id === id );

    let renderContent;

    if(currentRest) {
        renderContent = <Restaurant restaurantData={currentRest} />;
    } else {
        renderContent = <div>Ресторан не найден {id}</div>;
    }
return (
    <div>
      <Tabs 
        restaurants={restaurants} 
        activeId={id}
        onSelect={setId}
      />
      
      {renderContent}
    </div>
  );
};


