import styles from './Hero.module.scss';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.heading}>
          Make<br />learning fun!
        </h1>
        <p className={styles.sub}>
          Any subject, in any language, on any device, for all ages!
        </p>
        <a href="#" className={styles.cta}>Sign up for free</a>
        <div className={styles.download}>
          <p className={styles.downloadLabel}>Or download the app:</p>
          <div className={styles.appBtns}>
            <a href="#" className={styles.appBtn}>
              <span className={styles.appIcon}></span>
              <span className={styles.appBtnText}>
                <small>Download on the</small>
                <strong>App Store</strong>
              </span>
            </a>
            <a href="#" className={styles.appBtn}>
              <span className={styles.appIconPlay}>▶</span>
              <span className={styles.appBtnText}>
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className={styles.imageWrap}>
        <img
          src="/assets/4864af78733e2b1969f9bbd160b3232a8b9f4b46.png"
          alt="Learning illustration"
          className={styles.heroImg}
        />
      </div>
    </section>
  );
}
