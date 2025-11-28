import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.heroBackground}></div>
      <div className={styles.heroOverlay}></div>
      <div className={styles.heroContainer}>
        <h1 className={styles.heroHeading}>Build Smarter, Ship Faster</h1>
        <p className={styles.heroText}>
          AI-powered platform to accelerate your workflow and create beautiful, responsive websites effortlessly.
        </p>
        <div className={styles.heroButtons}>
          <button className={styles.heroButtonPrimary}>Get Started</button>
          <button className={styles.heroButtonSecondary}>Learn More</button>
        </div>
      </div>
    </section>
  );
}
