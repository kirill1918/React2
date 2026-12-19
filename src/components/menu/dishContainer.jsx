import { useSelector } from 'react-redux';
import { selectDishById } from '../../redux/entities/dishSlice';
import { Dish } from './dish';


export const DishContainer = ({ id }) => {
    const dish = useSelector((state) => selectDishById(state , id));

    if (!dish) {
        return dish
    }

    return <Dish dish = {dish} />
}