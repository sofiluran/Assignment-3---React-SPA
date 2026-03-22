import styles from './header.module.css'

const Header = ({ headertitle, subtitle, pageType }) => {
  return (
    <>
      <header className={`${styles.header} ${styles[pageType]}`}>
        <h1 className={styles.headerTitle}>{headertitle}</h1>
      </header >
      <h2 className={styles.subtitle}>{subtitle}</h2>
    </>
  )
}

export default Header