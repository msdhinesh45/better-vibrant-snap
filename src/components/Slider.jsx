import React from 'react';
import styles from './Slider.module.css';

const Slider = () => {
  return (
    <section className={styles.sliderSection}>
      <h2 className={styles.title}>Visual AI Magic</h2>
      <div className={styles.container}>
        <div className={styles.before}>
          <span>RAW VIDEO</span>
        </div>
        <div className={styles.after}>
          <span>AI ENHANCED</span>
        </div>
        {/* Inga namma real-time handle vekkalanaalum, static-ah 50/50 split design panna podhum */}
      </div>
    </section>
  );
};

export default Slider;