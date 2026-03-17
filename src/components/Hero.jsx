import React from 'react';
import { motion } from 'framer-motion';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.heroContainer}>
      {/* Background Neon Glows */}
      <div className={styles.glowBlue}></div>
      <div className={styles.glowPurple}></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className={styles.content}
      >
        <h1 className={styles.mainTitle}>
          Turn Screen Records into <br />
          <span className={styles.handwrittenHighlight}>Polished</span> Videos
        </h1>
        
        <p className={styles.subText}>
          Experience AI-powered editing that is 10x smarter and unique.
        </p>

        <div className={styles.ctaGroup}>
          <button className={styles.primaryBtn}>Get Started Free</button>
          <p className={styles.trustText}>Trusted by 2000+ Founders</p>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;