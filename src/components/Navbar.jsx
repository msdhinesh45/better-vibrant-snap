import React from 'react';
import styles from './Navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>Vibrant<span>AI</span></div>
      <div className={styles.links}>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <button className={styles.navBtn}>Get Started</button>
      </div>
    </nav>
  );
};

export default Navbar;