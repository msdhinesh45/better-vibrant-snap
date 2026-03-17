import Features from '../components/Features';
import styles from './FeaturesPage.module.css';

const reviews = [
  {
    name: 'Harini S.',
    role: 'Product Marketer',
    quote: 'From script to final export in one afternoon. This feature stack is seriously practical.',
  },
  {
    name: 'Arjun K.',
    role: 'Startup Founder',
    quote: 'Smart Crop and subtitles alone doubled our short-form output without hiring another editor.',
  },
  {
    name: 'Meera P.',
    role: 'Creator',
    quote: 'I spend less time cleaning clips and more time publishing. That was the exact goal.',
  },
];

const workflowSteps = [
  {
    title: '1. Drop your raw recording',
    text: 'Upload long recordings, walkthroughs, or webcam clips and let AI detect key speaking moments.',
  },
  {
    title: '2. Auto polish in minutes',
    text: 'Remove silence, add dynamic captions, and apply scene framing with one guided flow.',
  },
  {
    title: '3. Publish everywhere',
    text: 'Export for YouTube, Reels, and product demos with presets tuned for each format.',
  },
];

const FeaturesPage = () => {
  return (
    <section className={styles.wrapper}>
      <p className={styles.kicker}>Features</p>
      <h1 className={styles.title}>Everything you need to ship polished videos</h1>
      <p className={styles.subtitle}>Explore the editing tools creators use daily inside VibrantAI.</p>
      <Features />

      <section className={styles.reviewSection}>
        <h2 className={styles.sectionTitle}>Loved by teams after real launches</h2>
        <div className={styles.reviewGrid}>
          {reviews.map((review) => (
            <article className={styles.reviewCard} key={review.name}>
              <p className={styles.reviewStars}>★★★★★</p>
              <p className={styles.reviewQuote}>{review.quote}</p>
              <p className={styles.reviewName}>{review.name}</p>
              <p className={styles.reviewRole}>{review.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.workflowSection}>
        <h2 className={styles.sectionTitle}>How creators use these features daily</h2>
        <div className={styles.workflowGrid}>
          {workflowSteps.map((step) => (
            <article key={step.title} className={styles.workflowCard}>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
};

export default FeaturesPage;
