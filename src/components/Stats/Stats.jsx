import styles from './Stats.module.scss';

const stats = [
  'More than 50% of US teachers use Kurtis',
  'Players in more than 200 countries',
  'Over 30 million public games available',
  '97% of the Fortune 500 use Kurtis',
];

export default function Stats() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {stats.map((stat) => (
          <div key={stat} className={styles.item}>
            <span className={styles.bar} />
            <span className={styles.text}>{stat}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
