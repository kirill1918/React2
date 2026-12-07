import { useState } from "react";
import { Counter } from "../Counter/Counter";

export const DishCounter = ({min = 0}) => {
    const [amount , setAmount] = useState(min);

    const increment = () => setAmount((prev) => prev + 1 );
    const decrement = () => setAmount((prev) => Math.max(prev - 1 , min))

    return (
        <Counter value = {amount} increment={increment} decrement={decrement} />
    )

} 