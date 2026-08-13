import { useState } from 'react';


export const Counter = ({min = 0 , max = 5}) => {
    const [dish , setDish] = useState(min);

    function decrement() {
        if(dish > min) {
            setDish(dish - 1)
        }
    }  

    function increment() {
        if(dish < max) {
            setDish(dish + 1)
        }
    }

    return (
        <div>
            <button onClick = {decrement}>-</button>
            <span>{dish}</span>
            <button onClick = {increment}>+</button>
        </div>
    )
}