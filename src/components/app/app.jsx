import { restaurants } from "../../mock/mock";
import { Restaurant } from "../restaurant/restaurant";


export const App = () => {
  return (
    <div>
      {
        restaurants.map((data) => {
            return <Restaurant key={data.id} restaurantData={data}></Restaurant>;
        })
      }
    </div>
  );
};