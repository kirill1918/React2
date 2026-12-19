import { DishCounter } from "../DishCounter/DishCounter";

export const Dish = ({ dish }) => {
  return (
    <div>
      <span>{dish.name}</span>
      <DishCounter id = {dish.id} />
    </div>
  );
};