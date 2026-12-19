import { configureStore } from "@reduxjs/toolkit";
import { RestaurantSlice } from "./entities/restaurantsSlice";
import { dishSlice } from "./entities/dishSlice";
import { reviewSlice } from "./entities/reviewsSlice";
import { cartSlice } from "./entities/cartSlice";
import { userSlice } from "./entities/userSlice";

export const store = configureStore({
    reducer: {
        [RestaurantSlice.name]:RestaurantSlice.reducer,
        [dishSlice.name]:dishSlice.reducer,
        [reviewSlice.name]:reviewSlice.reducer,
        [cartSlice.name]:cartSlice.reducer,
        [userSlice.name]:userSlice.reducer,
    }
})