
import { createSlice } from "@reduxjs/toolkit";

const UserSlice = createSlice({
    name:'userDetails',
    initialState: {},
    reducers: {
        addUser(state, action){
            state.userName = action?.payload?.userName;
        }
    }
});

export const { addUser } = UserSlice.actions;

export default UserSlice.reducer;