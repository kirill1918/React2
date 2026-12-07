import { useContext } from 'react';
import { ThemeContext } from '../../theme-provider'; 
import styles from './button.module.css';
import classNames from "classnames";


export const Button = ({ size, onClick, children }) => {
  const { theme } = useContext(ThemeContext);

  const className = classNames(styles.root, {
    [styles.size500]: size === 'size500',
    [styles.size400]: size === 'size400',
    [styles.dark]: theme === 'dark',
    [styles.light]: theme === 'light',
  });

  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
};