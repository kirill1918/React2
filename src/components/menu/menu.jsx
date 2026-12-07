import { DishCounter } from "../DishCounter/DishCounter";

export const Menu = ({ menu }) => {
  return (
    <div>
      <h3>Меню</h3>
      <ul>
        {menu.map((dish) => (
          <li key={dish.id}>
            <span>{dish.name}</span>
            <DishCounter min ={0}/>
          </li>
        ))}
      </ul>
    </div>
  );
};
