import { useState } from 'react';
import styles from './Navbar.module.scss';

const Logo = ({ className = '' }) => (
  <div className={`${styles.logo} ${className}`}>
    <svg viewBox="0 0 45 45" className={styles.logoIcon}>
      <path
        d="M 35.412 0 C 41.43 9.808 44.999 22.005 44.999 35.226 C 44.999 38.457 44.784 41.628 44.374 44.718 C 42.832 44.902 41.269 44.998 39.688 44.998 C 23.157 44.998 8.585 34.707 0 19.063 L 30.362 19.063 L 35.412 0 Z"
        fill="#3A5AFF"
      />
    </svg>
    <span className={styles.logoText}>Kurtis Classrom</span>
  </div>
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Logo />

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}>
          <button className={styles.closeBtn} onClick={() => setMenuOpen(false)} aria-label="Close menu">✕</button>
          <a href="#" className={styles.navLink}>Home</a>
          <a href="#" className={styles.navLink}>Features</a>
          <a href="#" className={styles.navLink}>Pricing</a>
          <div className={styles.navDivider} />
          <a href="#" className={styles.btnSignup}>Sign up</a>
          <a href="#" className={styles.btnLogin}>Log in</a>
        </nav>

        <div className={styles.actions}>
          <span className={styles.lang}>EN <span className={styles.arrow}>▾</span></span>
          <a href="#" className={styles.btnSignup}>Sign up</a>
          <a href="#" className={styles.btnLogin}>Log in</a>
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <span />
            <span />
            <span style={{ width: '18px' }} />
          </button>
        </div>
      </div>

      {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} />}
    </header>
  );
}
