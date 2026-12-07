import styles from './header.module.css'
import { ToggleThemeButton } from '../toggle-theme-button/toggle-theme-button.jsx'
import { AuthButton } from '../auth-button/auth-button.jsx'

export const Header = () => {
    return <header className = {styles.header}>
        <span>Header</span>
        <div className= {styles.rightSection}>
        <ToggleThemeButton/>
        <AuthButton/>
        </div>
        
    </header> 
} 