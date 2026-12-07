import { Header } from "../Header/Header"
import { Footer } from "../Footer/Footer"
import { ProgressBar } from "../progress-bar/progress-bar"
import styles from "./layout.module.css"

export const Layout = ({children}) => {
    return (
        <div className = {styles.root}>
            <Header />
            <ProgressBar />

            <main className= {styles.main} >{children}</main>

            <Footer />
        </div>
    )
} 