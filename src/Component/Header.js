import React, { useContext } from 'react';
import ThemeContext from './ThemeContext';
import {theme} from './ThemeContext';

const Header = ({toggleTheme}) => {
    const context = useContext(ThemeContext);
    const changeTheme = (e) => {
        console.log(e.target.value);
        toggleTheme(theme[e.target.value]);        
    }
    return (
        <div style={{height:60, background:context?.background}}>
            <div className={"theme-drop"}>
                <select onChange={changeTheme}>
                    <option value='primary'>Primary</option>
                    <option value='secondary'>Secondary</option>
                </select>
            </div>
        </div>
    )
}
export default Header;