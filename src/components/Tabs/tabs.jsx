import { Button } from "../app/button/button"
import styles from './tabs.module.css'
export const Tabs = ({restaurants , onSelect}) => {
    return (
        <div className = {styles.tabs}>
            {restaurants.map((restaurant)=> {
                return <Button key = {restaurant.id}
                onClick = {() => onSelect(restaurant.id)}
                >{restaurant.name}</Button>
            })}
        </div>
    )
} 