import { useSelector } from "react-redux";
import { selectCartItems } from "../../redux/entities/cartSlice";
import { CartItem } from "./cartItem";

export const Cart = () => {
  const items = useSelector(selectCartItems);

  if (!items.length) {
    return <div>Корзина пуста</div>;
  }

  return (
    <div>
      <h3>Корзина</h3>
      <ul>
        {items.map(({ id, amount }) => (
          <li key={id}>
            <CartItem id={id} amount={amount} />
          </li>
        ))}
      </ul>
    </div>
  );
};