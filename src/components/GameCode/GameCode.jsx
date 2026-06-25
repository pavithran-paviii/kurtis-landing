import { useState } from 'react';
import styles from './GameCode.module.scss';

export default function GameCode() {
  const [code, setCode] = useState('');

  return (
    <>
      <section className={styles.teaser}>
        <h2 className={styles.teaserHeading}>Do you have a game code?</h2>
        <p className={styles.teaserSub}>Let's play for a while!</p>
      </section>

      <section className={styles.band}>
        <div className={styles.logoRow}>
          <svg viewBox="0 0 45 45" className={styles.logoIcon}>
            <path
              d="M 35.412 0 C 41.43 9.808 44.999 22.005 44.999 35.226 C 44.999 38.457 44.784 41.628 44.374 44.718 C 42.832 44.902 41.269 44.998 39.688 44.998 C 23.157 44.998 8.585 34.707 0 19.063 L 30.362 19.063 L 35.412 0 Z"
              fill="#fff"
            />
          </svg>
          <span className={styles.logoText}>Kurtis Classrom</span>
        </div>
        <div className={styles.form}>
          <div className={styles.inputRow}>
            <input
              type="text"
              placeholder="Write the code here"
              className={styles.input}
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
            <button className={styles.arrow} aria-label="Submit">→</button>
          </div>
          <p className={styles.hint}>Or try with 1234</p>
        </div>
      </section>

      <section className={styles.more}>
        <span className={styles.moreStatic}>Still more? </span>
        <a href="#" className={styles.moreLink}>Take a look to our features games</a>
      </section>
    </>
  );
}
