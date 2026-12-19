import { useSelector } from "react-redux";
import { selectUserById } from "../../redux/entities/userSlice";


export const User = ({ id }) => {
    const user = useSelector((state) => selectUserById(state , id))

    if(!user) {
        return null
    }

    return <span>{user.name}</span>
}