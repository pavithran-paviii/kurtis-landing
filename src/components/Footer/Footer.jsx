import styles from './Footer.module.scss';

const footerCols = [
  {
    heading: 'About',
    links: ['Company', 'Leadership', 'Jobs - HIRING!', 'Pricing', 'Press', 'Investors'],
  },
  {
    heading: 'Solutions',
    links: ['At School', 'At Work', 'At Home'],
  },
  {
    heading: 'Resources',
    links: ['Study with Kurtis', 'Blog', 'Kurtis Certified', 'Help Center', 'Library', 'Shop', 'Safety center'],
  },
  {
    heading: 'Terms and conditions',
    links: ['Terms and Conditions', 'Privacy Policy', 'US Privacy Laws', "Children's Privacy Policy", 'Inclusion and Accessibility policy'],
  },
];

const socials = [
  { label: 'LinkedIn', icon: 'in' },
  { label: 'Facebook', icon: 'f' },
  { label: 'X', icon: '✕' },
  { label: 'Instagram', icon: '◎' },
  { label: 'TikTok', icon: '♪' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <svg viewBox="0 0 45 45" className={styles.logoIcon}>
              <path
                d="M 35.412 0 C 41.43 9.808 44.999 22.005 44.999 35.226 C 44.999 38.457 44.784 41.628 44.374 44.718 C 42.832 44.902 41.269 44.998 39.688 44.998 C 23.157 44.998 8.585 34.707 0 19.063 L 30.362 19.063 L 35.412 0 Z"
                fill="#fff"
              />
            </svg>
            <span className={styles.logoText}>Kurtis Classrom</span>
          </div>

          <p className={styles.appLabel}>Get the app:</p>
          <div className={styles.appBtns}>
            <a href="#" className={styles.appBtn}>
              <span></span>
              <span className={styles.appBtnText}>
                <small>Download on the</small>
                <strong>App Store</strong>
              </span>
            </a>
            <a href="#" className={styles.appBtn}>
              <span>▶</span>
              <span className={styles.appBtnText}>
                <small>GET IT ON</small>
                <strong>Google Play</strong>
              </span>
            </a>
            <a href="#" className={styles.appBtn}>
              <span>◇</span>
              <span className={styles.appBtnText}>
                <small>EXPLORE IT ON</small>
                <strong>AppGallery</strong>
              </span>
            </a>
          </div>

          <p className={styles.followLabel}>Follow us:</p>
          <div className={styles.socials}>
            {socials.map((s) => (
              <a key={s.label} href="#" className={styles.socialIcon} aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {footerCols.map((col) => (
          <div key={col.heading} className={styles.col}>
            <h4 className={styles.colHeading}>{col.heading}</h4>
            <ul className={styles.colLinks}>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" className={styles.colLink}>{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <span className={styles.copyright}>Copyright @ 2020, Kurtis. All rights reserved.</span>
          <div className={styles.badges}>
            <span className={styles.badge}>Microsoft Partner</span>
            <span className={styles.badge}>Google for Education</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
