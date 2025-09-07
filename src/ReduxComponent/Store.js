import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./CounterSlice";
import UserSlice from "./UserSlice";

const Store = configureStore({
    reducer: {
        counter: counterReducer,
        userDetails: UserSlice
    }
});
export default Store;