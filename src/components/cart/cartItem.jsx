import { useSelector } from "react-redux";
import { selectDishById } from "../../redux/entities/dishSlice";


export const CartItem = ({ id, amount }) => {
  const dish = useSelector((state) => selectDishById(state, id));

  if (!dish) {
    return null;
  }

  return (
    <div>
      <span>{dish.name}</span> — <span>{amount} шт.</span>
      
    </div>
  );
};