import styles from './PricingPage.module.css';

const plans = [
  {
    name: 'Starter',
    price: '$12',
    desc: 'Solo creators who need smart cuts and subtitles.',
    points: ['720p exports', 'Auto-captions', 'Basic analytics'],
  },
  {
    name: 'Pro',
    price: '$29',
    desc: 'Teams creating daily reels and launch videos.',
    points: ['4K exports', 'Team workspace', 'Brand templates'],
    featured: true,
  },
  {
    name: 'Studio',
    price: '$79',
    desc: 'Brands with advanced collaboration and export control.',
    points: ['Priority support', 'Unlimited projects', 'Advanced review links'],
  },
];

const paymentReviews = [
  {
    name: 'Anika R.',
    role: 'SaaS Founder',
    text: 'Worth every rupee. One launch video paid this subscription in 2 days.',
  },
  {
    name: 'Rohit M.',
    role: 'Growth Lead',
    text: 'Pricing is fair for teams. We replaced two tools and still saved budget.',
  },
  {
    name: 'Dhiya P.',
    role: 'Freelance Creator',
    text: 'I started with trial and upgraded fast. Quality feels premium for this cost.',
  },
];

const PricingPage = ({ onStartTrial }) => {
  return (
    <section className={styles.wrapper}>
      <p className={styles.kicker}>Pricing</p>
      <h1 className={styles.title}>Choose a plan and create videos without bottlenecks</h1>
      <p className={styles.subtitle}>Simple monthly pricing. No hidden surprises. Upgrade anytime.</p>

      <div className={styles.grid}>
        {plans.map((plan) => (
          <article className={`${styles.card} ${plan.featured ? styles.featuredCard : ''}`} key={plan.name}>
            {plan.featured ? <span className={styles.badge}>Most Popular</span> : null}
            <h2>{plan.name}</h2>
            <p className={styles.price}>{plan.price}/mo</p>
            <p className={styles.cardDesc}>{plan.desc}</p>

            <ul className={styles.pointList}>
              {plan.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>

            <button type="button" className={styles.planBtn} onClick={onStartTrial}>
              Start free trial
            </button>
          </article>
        ))}
      </div>

      <section className={styles.reviewSection}>
        <h2 className={styles.reviewTitle}>People love this pricing</h2>
        <p className={styles.reviewSub}>What users said after paying and shipping with VibrantAI.</p>

        <div className={styles.reviewGrid}>
          {paymentReviews.map((review) => (
            <article className={styles.reviewCard} key={review.name}>
              <p className={styles.reviewStars}>★★★★★</p>
              <p className={styles.reviewText}>{review.text}</p>
              <p className={styles.reviewName}>{review.name}</p>
              <p className={styles.reviewRole}>{review.role}</p>
            </article>
          ))}
        </div>
      </section>
    </section>
  );
};

export default PricingPage;
