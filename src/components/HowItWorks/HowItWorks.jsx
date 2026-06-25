import styles from './HowItWorks.module.scss';

const steps = [
  {
    img: '/assets/5f8f0efc7230d52a06df2d7632d2ae012432727a.png',
    title: 'Create',
    desc: 'It only takes minutes to create a learning game or trivia quiz on any topic, in any language.',
    imgLeft: true,
  },
  {
    img: '/assets/6bb343a26ab30a163d07dc956d70ae829e72d0eb.png',
    title: 'Host or share',
    desc: 'Host a live game with questions on a big screen or share a game with remote players.',
    imgLeft: false,
  },
  {
    img: '/assets/83d326f96223c579e7e2a1d5badd10ff4d1413b1.png',
    title: 'Play',
    desc: 'Game on! Join a kahoot with a PIN provided by the host and answer questions on your device.',
    imgLeft: true,
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.titleWrap}>
          <h2 className={styles.title}>
            How does Kurtis work?
            <span className={styles.underline} />
          </h2>
        </div>

        {steps.map((step, i) => (
          <div
            key={step.title}
            className={`${styles.row} ${step.imgLeft ? styles.rowImgLeft : styles.rowImgRight}`}
          >
            <div className={styles.imgCol}>
              <img src={step.img} alt={step.title} className={styles.img} />
            </div>
            <div className={styles.textCol}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
