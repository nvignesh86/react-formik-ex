import { createContext } from "react";

export const theme = {
    primary: {
        background: '#c3d3ff'
    },
    secondary: {
        background: '#ffd3c3'
    }
}

const ThemeContext = createContext(theme.primary);
export default ThemeContext;