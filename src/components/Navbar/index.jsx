import styles from './navbar.module.css'
import Logo from '../Logo'
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from 'react';

const Navbar = ({ updateFunction }) => {

  const [showMenu, setShowMenu] = useState(false)

  return (
    <nav className={styles.navWarapper}>

      <GiHamburgerMenu onClick={() => setShowMenu(!showMenu)} className={styles.hamburger} />

      <div className={`${styles.nav} ${showMenu ? styles.active : ""}`}>
        <div className={styles.logo}>
          <Logo />
        </div>
        <div className={styles.navItem} onClick={() => updateFunction(null)}>Home</div>
        <div className={styles.navItem} onClick={() => updateFunction("Rooms")}>Rooms</div>
        <div className={styles.navItem} onClick={() => updateFunction("Spa")}>Spa</div>
      </div>
    </nav>
  )
}

export default Navbar