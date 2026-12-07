
import { useContext } from 'react';
import { ThemeContext } from '../theme-provider';
import { Button } from '../app/button/button.jsx';

export const ToggleThemeButton = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const buttonText = theme === 'dark' ? ' Switch to Light' : ' Switch to Dark';

  return (
    <Button
      onClick={toggleTheme}
    >
      {buttonText}
    </Button>
  );
};