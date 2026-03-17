import styles from './Hero.module.css';

const ratingAvatars = [
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80',
  'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=80&q=80',
];

const Hero = ({ onGetStarted }) => {
  return (
    <section className={styles.heroContainer}>
      <div className={styles.glowBlue}></div>
      <div className={styles.glowPurple}></div>

      <div className={styles.content}>
        <h1 className={styles.mainTitle}>
          Ship magnetic demo videos from raw recordings in{' '}
          <span className={styles.handwrittenHighlight}>one focused flow</span>
        </h1>
        
        <p className={styles.subText}>
          Record once, auto-clean the timeline, and publish story-driven videos without spending hours in edits.
        </p>

        <div className={styles.ctaGroup}>
          <button type="button" className={styles.primaryBtn} onClick={onGetStarted}>
            Get Started Free
          </button>
          <div className={styles.ratingWrap}>
            <div className={styles.avatarStack}>
              {ratingAvatars.map((avatar, index) => (
                <img key={avatar} src={avatar} alt="Founder avatar" className={styles.avatar} style={{ zIndex: 10 - index }} />
              ))}
            </div>

            <div className={styles.ratingTextBlock}>
              <p className={styles.stars}>★★★★★</p>
              <p className={styles.trustText}>Trusted by 1827+ founders</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;