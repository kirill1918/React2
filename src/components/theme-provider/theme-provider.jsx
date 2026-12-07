import { ThemeContext } from "."
import { useState } from "react";
import { useCallback } from "react";

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('dark');

  
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
}, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};