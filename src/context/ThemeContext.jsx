// Light/dark theme: saved in the browser and applied to Bootstrap
import {createContext, useContext, useEffect, useState} from "react";

const ThemeContext = createContext();

export function ThemeProvider({children}) {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  // Bootstrap switches colors when data-bs-theme changes
  useEffect(() => {
    document.documentElement.dataset.bsTheme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return <ThemeContext.Provider value={{theme, setTheme, toggleTheme}}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
