import styles from './Testimonial.module.scss';

export default function Testimonial() {
  return (
    <section className={styles.section}>
      <div className={styles.titleWrap}>
        <h2 className={styles.title}>
          Our best customers
          <span className={styles.underline} />
        </h2>
      </div>

      <div className={styles.inner}>
        <div className={styles.profile}>
          <div className={styles.bubble}>
            I love these games!
            <span className={styles.bubbleTail} />
          </div>
          <img
            src="/assets/96dc486ea24aa7b96bbc734547262d990c910b7f.jpg"
            alt="Martha"
            className={styles.avatar}
          />
        </div>

        <div className={styles.divider} />

        <div className={styles.quote}>
          <p className={styles.name}>Martha | Norwegian Air</p>
          <p className={styles.text}>
            Recusandae sunt voluptate repellat velit dolorem eos nostrum cupiditate. Labore porro
            cupiditate reiciendis enim neque. Modi eos autem expedita voluptatibus dignissimos
            repellat.
            <br /><br />
            Sit et aut minus quod vitae. Aut occaecati cupiditate neque dolore amet beatae quasi
            aliquam.
          </p>
          <img
            src="/assets/c65254a2e46123119b8571ce38da4aa71715d421.png"
            alt="Norwegian Air"
            className={styles.companyLogo}
          />
        </div>
      </div>

      <div className={styles.dots}>
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`${styles.dot} ${i === 0 ? styles.dotActive : ''}`} />
        ))}
      </div>
    </section>
  );
}
