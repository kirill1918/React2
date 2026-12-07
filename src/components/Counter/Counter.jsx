import { Button } from "../app/button/button";
import styles from './counter.module.css'
export const Counter = ({value , increment , decrement , min = 0 , max = 5}) => {
    return (
        <>
        <Button onClick = {decrement}>-</Button>
        <span className= {styles.count}>{value}</span>
        <Button onClick = {increment}>+</Button>
        </>
    )
} 