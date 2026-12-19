import { DishContainer } from "./dishContainer";

export const Menu = ({ menu }) => {
  return (
    <div>
      <h3>Меню</h3>
      <ul>
        {menu.map((dishId) => (
          <li key={dishId}>
            <DishContainer id={dishId} />
          </li>
        ))}
      </ul>
    </div>
  );
};
