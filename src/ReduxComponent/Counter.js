import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, incrementByValue, addIncrementIfOdd} from './CounterSlice';

const Counter = () => {
    const dispatch = useDispatch();
    const counter = useSelector((state)=> {
        console.log("State", state);
        return state.counter;
    })
    const [value, setValue] = useState();
    return (
        <>
        <h3> Counter: {counter?.value}</h3>
        <input type="text" value={value}onChange={(e) => {setValue(e.target.value)}}/>
        <button onClick={() => dispatch(increment())}> Increment </button>
        <button onClick={() => dispatch(decrement())}> decrement </button>
        <button onClick={() => dispatch(incrementByValue(Number(value)))}> Increment By Value</button>
        <button onClick={() => dispatch(addIncrementIfOdd(Number(value)))}>Increment If Odd</button>
        </>
    )
}
export default Counter; 