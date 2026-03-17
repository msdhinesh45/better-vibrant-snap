import React from 'react';
import { motion } from 'framer-motion';
import styles from './Features.module.css';

const features = [
  { title: "AI Voice Enhance", desc: "Studio quality audio in one click.", icon: "🎙️" },
  { title: "Smart Crop", desc: "Auto-reframes for TikTok & Reels.", icon: "📱" },
  { title: "Silence Remover", desc: "Skip the boring parts automatically.", icon: "⚡" },
  { title: "Magic Subtitles", desc: "Dynamic captions that pop.", icon: "✍️" }
];

const Features = () => {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {features.map((f, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.05 }}
            className={styles.card}
          >
            <div className={styles.icon}>{f.icon}</div>
            <h3 className={styles.cardTitle}>{f.title}</h3>
            <p className={styles.cardDesc}>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Features;