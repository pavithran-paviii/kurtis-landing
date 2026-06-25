import styles from './ReadyCTA.module.scss';

export default function ReadyCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.imgCol}>
          <img
            src="/assets/f06dfaec2e9e031e53164b066a8648806189e6e7.png"
            alt="Ready to learn"
            className={styles.img}
          />
        </div>
        <div className={styles.textCol}>
          <h2 className={styles.heading}>
            Ready for make learning fun!
          </h2>
          <a href="#" className={styles.cta}>Sign up for free</a>
        </div>
      </div>
    </section>
  );
}
