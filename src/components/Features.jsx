import styles from './Features.module.css';

const features = [
  {
    title: 'AI Voice Enhance',
    desc: 'Studio quality audio in one click.',
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Smart Crop',
    desc: 'Auto-reframes for Reels and Shorts.',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Silence Remover',
    desc: 'Skip dead air and keep videos punchy.',
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Magic Subtitles',
    desc: 'Dynamic captions that keep viewers engaged.',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80',
  },
];

const Features = () => {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {features.map((f, i) => (
          <div key={i} className={styles.card}>
            <img src={f.image} alt={f.title} className={styles.thumbnail} />
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardDesc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;