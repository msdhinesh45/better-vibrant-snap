import styles from './Slider.module.css';

const baseImage =
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1600&q=90';

const Slider = () => {
  return (
    <section className={styles.sliderSection}>
      <h2 className={styles.title}>Visual AI Magic</h2>
      <div className={styles.transformBadge} aria-hidden="true">
        <span className={styles.badgeFrom}>Before</span>
        <span className={styles.badgeDivider}>to</span>
        <span className={styles.badgeTo}>After</span>
      </div>
      <div className={styles.container}>
        <div className={styles.before}>
          <img src={baseImage} alt="Raw video quality preview" className={`${styles.previewImg} ${styles.rawPreview}`} />
          <span>RAW VIDEO</span>
        </div>
        <div className={styles.after}>
          <img src={baseImage} alt="AI enhanced quality preview" className={`${styles.previewImg} ${styles.enhancedPreview}`} />
          <span>AI ENHANCED</span>
        </div>
      </div>
    </section>
  );
};

export default Slider;