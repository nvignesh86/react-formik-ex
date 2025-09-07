import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Counter from '../ReduxComponent/Counter';
import { addUser } from '../ReduxComponent/UserSlice';

const Home = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const userName = useSelector((state) => {
        console.log(state);
        return state?.userDetails?.userName})
    useEffect(()=>{
        console.log("Location", location);
        dispatch(addUser({userName: location?.state?.userName}));
    }, [location, dispatch])

    return (
        <>
        <div> Home </div>
        <div>User Name : {userName}</div>
        <Counter />
        </>
    );
}
export default Home;