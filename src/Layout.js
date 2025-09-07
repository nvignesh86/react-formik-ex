import React, {useState} from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import {Provider} from 'react-redux';

import Header from './Component/Header';
//import SignupForm from './Component/SignupForm';
import ThemeContext from './Component/ThemeContext';
import { theme } from "./Component/ThemeContext";
import './Component/main.css'; 
import LoginForm from './Component/LoginForm';
import Home from './Component/Home'; 
import Store from './ReduxComponent/Store'

const Layout = () => {
    const [themeValue, setThemeValue] = useState(theme.primary);

    const toggleTheme = (theme) => {
        setThemeValue(theme);
    }

    return (
        <>
        <Provider store={Store}>
        <BrowserRouter>
            <ThemeContext.Provider value ={themeValue}>            
                <Header toggleTheme={toggleTheme}/>
                <Routes>
                    <Route path="/" element={<LoginForm />} exact />
                    <Route path="/home" element={<Home />} />
                </Routes>
            </ThemeContext.Provider>
        </BrowserRouter>
        </Provider>
        </>
    );
};
export default Layout;