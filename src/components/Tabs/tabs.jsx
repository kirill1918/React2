export const Tabs = ({restaurants , onSelect}) => {
    return (
        <div>
            {restaurants.map((restaurant)=> {
                return <button key = {restaurant.id}
                onClick = {() => onSelect(restaurant.id)}
                >{restaurant.name}</button>
            })}
        </div>
    )
} 