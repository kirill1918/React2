import {  useState} from "react"
import { AuthContext } from './auth'

export const AuthContextProvider = ({children}) => {
    const [user , setUser] = useState(null);

    const login = () => {
        setUser({
            name: 'USER'
        })
    }

    const logout = () => setUser(null);

    return (
        <AuthContext value = {{user , login , logout}}>{children}</AuthContext>
    )
        
}