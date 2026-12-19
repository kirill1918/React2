
import { useDispatch, useSelector } from "react-redux";
import { addToCart , removeFromCart , selectAmountById } from "../../redux/entities/cartSlice";
import { Counter } from "../Counter/Counter";

export const DishCounter = ({id}) => {
    const dispatch = useDispatch();
    const amount = useSelector((state) => selectAmountById(state , id))

    const increment = () => dispatch(addToCart(id))
    const decrement = () => dispatch(removeFromCart(id))

    return (
        <Counter value = {amount} increment={increment} decrement={decrement} />
    )

} 