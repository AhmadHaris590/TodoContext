import { createContext, useContext } from "react";

export const Theme = createContext({
    themeMode: "dark",
    lightTheme: () => { },
    darkTheme: () => { }
});

export const ThemeProvider = Theme.Provider;

export const useTheme=()=> {
    return useContext(Theme)
}