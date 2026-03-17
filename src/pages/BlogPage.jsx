import styles from './BlogPage.module.css';

const featuredPost = {
  title: 'From rough clips to launch-ready edits in one sprint',
  summary:
    'We documented how three small teams transformed long recordings into daily social content using structured AI workflows and tighter review loops.',
  image:
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
  date: 'March 15, 2026',
  author: 'Nila Raman',
  avatar:
    'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&q=80',
};

const posts = [
  {
    title: 'Why product demos now beat static onboarding docs',
    excerpt: 'A practical framework to replace long help articles with short guided clips users actually finish.',
    date: 'March 12, 2026',
    author: 'Karthik V.',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    tag: 'Product',
  },
  {
    title: 'Editing less, publishing more: the creator playbook',
    excerpt: 'How creators batch content and ship five platforms from one source without sacrificing quality.',
    date: 'March 10, 2026',
    author: 'Aarthi S.',
    image: 'https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=900&q=80',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    tag: 'Creators',
  },
  {
    title: 'Smart captions that improve watch time on short videos',
    excerpt: 'Caption rhythm, line breaks, and contrast choices that make spoken content easier to follow.',
    date: 'March 8, 2026',
    author: 'Raghav P.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    tag: 'Growth',
  },
  {
    title: 'Building a weekly content machine for B2B teams',
    excerpt: 'A simple planning board that keeps marketers, founders, and editors aligned every week.',
    date: 'March 5, 2026',
    author: 'Divya M.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80',
    tag: 'Workflow',
  },
  {
    title: 'How to turn webinars into high-converting micro clips',
    excerpt: 'Slice, score, and sequence your strongest moments so your long-form sessions keep working all month.',
    date: 'March 2, 2026',
    author: 'Naveen R.',
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=900&q=80',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    tag: 'Strategy',
  },
  {
    title: 'The quality checklist we run before every export',
    excerpt: 'Frame safety, subtitle pacing, brand consistency, and the final checks that avoid expensive re-edits.',
    date: 'February 28, 2026',
    author: 'Priya D.',
    image: 'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    tag: 'Quality',
  },
];

const BlogPage = () => {
  return (
    <section className={styles.wrapper}>
      <header className={styles.hero}>
        <p className={styles.kicker}>VibrantAI Journal</p>
        <h1 className={styles.title}>Ideas, experiments, and practical video workflows</h1>
        <p className={styles.subtitle}>
          Fresh notes from creators and product teams building faster content systems.
        </p>
      </header>

      <article className={styles.featured}>
        <img src={featuredPost.image} alt={featuredPost.title} className={styles.featuredImage} loading="lazy" />
        <div className={styles.featuredBody}>
          <p className={styles.featuredLabel}>Featured Story</p>
          <h2>{featuredPost.title}</h2>
          <p>{featuredPost.summary}</p>
          <div className={styles.metaRow}>
            <img src={featuredPost.avatar} alt={featuredPost.author} className={styles.avatar} loading="lazy" />
            <div>
              <p className={styles.author}>{featuredPost.author}</p>
              <p className={styles.date}>Posted on {featuredPost.date}</p>
            </div>
          </div>
        </div>
      </article>

      <section className={styles.grid}>
        {posts.map((post) => (
          <article key={post.title} className={styles.card}>
            <img src={post.image} alt={post.title} className={styles.cardImage} loading="lazy" />
            <div className={styles.cardBody}>
              <span className={styles.tag}>{post.tag}</span>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className={styles.metaRow}>
                <img src={post.avatar} alt={post.author} className={styles.avatar} loading="lazy" />
                <div>
                  <p className={styles.author}>{post.author}</p>
                  <p className={styles.date}>Posted on {post.date}</p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
    </section>
  );
};

export default BlogPage;
