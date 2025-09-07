
import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name:'counter',
    initialState: {
        value : 0
    },
    reducers: {
        increment(state){
            state.value += 1;
        },
        decrement(state){
            state.value -= 1;
        },
        incrementByValue (state, action) {
            state.value += action.payload;
        }
    }
});

export const addIncrementIfOdd = (payload) => {
    return (dispatch, getState) => {
        const currentValue = getState()?.counter?.value;
        if(currentValue % 2 === 1){
            dispatch(incrementByValue(payload));
        }
    }
}

export const {increment, decrement, incrementByValue } = counterSlice.actions;

export default counterSlice.reducer;