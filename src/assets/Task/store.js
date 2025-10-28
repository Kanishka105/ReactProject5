import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice"
import userReducer from "./userSlice"
const store=configureStore({
    reducer:{
        user:userReducer,
        cart:cartReducer,
    }
})
export default  store;