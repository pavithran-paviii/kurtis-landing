import styles from './WhoIsFor.module.scss';

const cards = [
  {
    bg: '#3A5AFF',
    icon: '/assets/svg/icon-school.svg',
    title: 'At School',
    desc: 'Engaging group and distance learning for teachers and students.',
  },
  {
    bg: '#FFC43B',
    icon: '/assets/svg/icon-work.svg',
    title: 'At work',
    desc: 'For training, e-learning, interactive presentations and more.',
  },
  {
    bg: '#3CC5FF',
    icon: '/assets/svg/icon-home.svg',
    title: 'At home',
    desc: 'Apps and games for family fun or home study.',
  },
  {
    bg: '#FF3B53',
    icon: '/assets/svg/icon-apps.svg',
    title: 'Learning apps',
    desc: 'Engage kids with the Kurtis family of learning apps.',
  },
];

export default function WhoIsFor() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>
            Who is{' '}
            <span className={styles.highlight}>
              Kurtis
              <span className={styles.underline} />
            </span>{' '}
            for?
          </h2>
        </div>

        <div className={styles.grid}>
          {cards.map((card) => (
            <div key={card.title} className={styles.card}>
              <div className={styles.iconBox} style={{ background: card.bg }}>
                <img
                  src={card.icon}
                  alt={card.title}
                  className={styles.icon}
                  style={{ filter: 'brightness(0) invert(1)' }}
                />
              </div>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.desc}</p>
              <a href="#" className={styles.link}>Learn more</a>
            </div>
          ))}
        </div>

        <div className={styles.ctaWrap}>
          <a href="#" className={styles.cta}>SIGN UP NOW</a>
        </div>
      </div>
    </section>
  );
}
