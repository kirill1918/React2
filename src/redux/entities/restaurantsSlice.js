import { createSlice } from "@reduxjs/toolkit";
import { normalizedRestaurants } from "../../mock/normalized-mock";

const initialState = {
    entities: normalizedRestaurants.reduce((acc , restaurant) => {
        acc[restaurant.id] = restaurant;
        return acc;
    } , {}),
    ids: normalizedRestaurants.map(({ id }) => id )
}

console.log(initialState)

export const RestaurantSlice = createSlice({
    name:'restaurant',
    initialState,
    selectors: {
        selectRestaurantIds: (state ) => state.ids,
        selectRestaurantById: (state , id) => state.entities[id]
    }
});

export const { selectRestaurantById , selectRestaurantIds } = RestaurantSlice.selectors