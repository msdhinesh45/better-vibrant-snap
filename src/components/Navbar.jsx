import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Navbar.module.css';
import logoMark from '../assets/logo-mark.svg';

const Navbar = ({ onOpenAuthModal }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleAuthClick = (mode) => {
    onOpenAuthModal(mode);
    closeMenu();
  };

  return (
    <header className={styles.headerWrap}>
      <nav className={styles.navbar}>
        <NavLink to="/" className={styles.logo} onClick={closeMenu}>
          <img src={logoMark} alt="VibrantAI logo" className={styles.logoMark} />
          Vibrant<span>AI</span>
        </NavLink>

        <button
          type="button"
          className={styles.hamburger}
          aria-label="Toggle navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className={`${styles.bar} ${isMenuOpen ? styles.barTopOpen : ''}`} />
          <span className={`${styles.bar} ${isMenuOpen ? styles.barMiddleOpen : ''}`} />
          <span className={`${styles.bar} ${isMenuOpen ? styles.barBottomOpen : ''}`} />
        </button>

        <div className={`${styles.links} ${isMenuOpen ? styles.linksOpen : ''}`}>
          <NavLink to="/" className={styles.link} onClick={closeMenu}>
            Home
          </NavLink>
          <NavLink to="/features" className={styles.link} onClick={closeMenu}>
            Features
          </NavLink>
          <NavLink to="/pricing" className={styles.link} onClick={closeMenu}>
            Pricing
          </NavLink>
          <NavLink to="/blog" className={styles.link} onClick={closeMenu}>
            Blog
          </NavLink>
          <button type="button" className={styles.loginBtn} onClick={() => handleAuthClick('login')}>
            Log in
          </button>
          <button type="button" className={styles.signupBtn} onClick={() => handleAuthClick('signup')}>
            Sign up
          </button>
        </div>

        {isMenuOpen ? <button type="button" className={styles.backdrop} onClick={closeMenu} aria-label="Close menu" /> : null}
      </nav>
    </header>
  );
};

export default Navbar;