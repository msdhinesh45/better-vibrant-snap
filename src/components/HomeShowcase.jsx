import styles from './HomeShowcase.module.css';

const partnerNames = ['Afterglow', 'Dripsly', 'AmplitudeX', 'Attentive Labs', 'Gongo'];

const steps = [
  {
    title: '1. Import video or record your screen',
    desc: 'Capture demos, tutorials, and walkthroughs without switching between multiple tools.',
    image:
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: '2. Edit and polish instantly with AI',
    desc: 'Auto-clean pauses, improve voice clarity, and apply branded layouts in a guided flow.',
    image:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
  },
  {
    title: '3. Share and convert your audience',
    desc: 'Add call-to-actions and export formats built for social, docs, and sales follow-ups.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
];

const toolTabs = [
  'Remove silence',
  'Enhance voice',
  'AI voiceover',
  'Beautiful layouts',
  'Dynamic zoom',
  'Auto captions',
  'Analytics links',
];

const HomeShowcase = () => {
  return (
    <section className={styles.wrapper}>
      <section className={styles.trustSection}>
        <p className={styles.kicker}>Chosen by launch teams and creators</p>
        <h2 className={styles.trustTitle}>Create a video in minutes, not hours</h2>
        <div className={styles.partnerRow}>
          {partnerNames.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
      </section>

      <section className={styles.workflowSection}>
        <h2>One flow from raw recording to published video</h2>
        <div className={styles.stepGrid}>
          {steps.map((step) => (
            <article key={step.title} className={styles.stepCard}>
              <img src={step.image} alt={step.title} loading="lazy" />
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.editorSection}>
        <h2>Easily editable, even on tight deadlines</h2>
        <div className={styles.editorFrame}>
          <img
            src="https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1900&q=80"
            alt="Editor workspace preview"
            loading="lazy"
          />
        </div>
      </section>

      <section className={styles.storySection}>
        <div className={styles.storyMedia}>
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80"
            alt="Team recording a product walkthrough"
            loading="lazy"
          />
        </div>
        <div className={styles.storyContent}>
          <h2>Just record. We handle the heavy edits for you.</h2>
          <p>
            From dead-air cleanup to layout polish, the platform handles repetitive editing decisions so your team can
            focus on message quality.
          </p>
          <ul>
            <li>Automatic pause and filler-word trimming</li>
            <li>Voice enhancement tuned for narration</li>
            <li>CTA overlays for signups, demos, and bookings</li>
          </ul>
        </div>
      </section>

      <section className={styles.toolsSection}>
        <h2>AI video editing tools built for simplicity</h2>
        <div className={styles.toolsShell}>
          <aside className={styles.toolsList}>
            {toolTabs.map((tool, index) => (
              <p key={tool} className={index === 0 ? styles.toolActive : ''}>
                {tool}
              </p>
            ))}
          </aside>
          <div className={styles.toolsPreview}>
            <img
              src="https://images.unsplash.com/photo-1484417894907-623942c8ee29?auto=format&fit=crop&w=1400&q=80"
              alt="Feature preview panel"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </section>
  );
};

export default HomeShowcase;
