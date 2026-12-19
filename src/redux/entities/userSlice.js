import { createSlice } from "@reduxjs/toolkit";;
import {normalizedUsers} from '../../mock/normalized-mock';



const initialState = {
    entities: normalizedUsers.reduce((acc , user) => {
        acc[user.id] = user;
        return acc;
    } , {}),
    ids: normalizedUsers.map(({ id }) => id)
}
export const userSlice = createSlice({
    name:'user',
    initialState,
    selectors: {
        selectUserById: (state , id) => state.entities[id]
    }
})

export const {selectUserById} = userSlice.selectors;