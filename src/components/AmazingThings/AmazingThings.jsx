import { useRef, useState, useEffect } from 'react';
import styles from './AmazingThings.module.scss';

const cards = [
  {
    bg: '#2F281E',
    textColor: '#fff',
    descColor: '#D8D3CA',
    title: 'Kurtis Classroom',
    desc: 'The next generation of corporate learning.',
    img: '/assets/6a1ff92f1051001c84548ffe4b18b3ce3a23e01f.png',
    badge: null,
    linkColor: '#fff',
  },
  {
    bg: '#FFC43B',
    textColor: '#2F281E',
    descColor: '#5C5547',
    title: 'Premium+ for schools',
    desc: 'Create and teach interactive lessons students will love!',
    img: '/assets/07cbc5569a5d12fede2937924a45be9a37746781.png',
    badge: 'New',
    linkColor: '#2F281E',
  },
  {
    bg: '#3A5AFF',
    textColor: '#fff',
    descColor: '#DCE2FF',
    title: 'Microsoft Teams',
    desc: 'Make remote work better with our powerful integration.',
    img: '/assets/b4eaef0c50219d5b6f96b7c389443725fed5661a.jpg',
    badge: null,
    linkColor: '#fff',
  },
  {
    bg: '#46178F',
    textColor: '#fff',
    descColor: '#E2D7F2',
    title: 'Join the kurtis of week',
    desc: 'Educate about Implicit Bias & Inclusion, with Quizzes.',
    img: '/assets/b7dfd7ac0e4ba270776a096bd1ae24841a56447f.png',
    badge: null,
    linkColor: '#fff',
    linkText: 'Join now!',
  },
];

export default function AmazingThings() {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollTo = (i) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i];
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const center = track.scrollLeft + track.clientWidth / 2;
      let closest = 0;
      let minDist = Infinity;
      Array.from(track.children).forEach((child, i) => {
        const cardCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(center - cardCenter);
        if (dist < minDist) { minDist = dist; closest = i; }
      });
      setActiveIndex(closest);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className={styles.section}>
      <div className={styles.titleWrap}>
        <h2 className={styles.title}>
          Amazing things are happening
          <span className={styles.underline} />
        </h2>
      </div>

      <div className={styles.track} ref={trackRef}>
        {cards.map((card, i) => (
          <div
            key={i}
            className={styles.card}
            style={{ background: card.bg, color: card.textColor }}
          >
            {card.badge && (
              <span className={styles.badge}>{card.badge}</span>
            )}
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc} style={{ color: card.descColor }}>{card.desc}</p>
              <a
                href="#"
                className={styles.cardLink}
                style={{ color: card.linkColor, borderColor: card.linkColor }}
              >
                {card.linkText || 'Learn more'}
              </a>
            </div>
            <div className={styles.cardImg}>
              <img src={card.img} alt={card.title} />
            </div>
          </div>
        ))}
      </div>

      <div className={styles.dots}>
        {cards.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === activeIndex ? styles.dotActive : ''}`}
            onClick={() => scrollTo(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
