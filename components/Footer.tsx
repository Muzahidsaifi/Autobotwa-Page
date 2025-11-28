import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footerSection}>
      <p className={styles.footerText}>&copy; 2025 AutoBot Muzahid. All rights reserved.</p>
      <div className={styles.socialLinks}>
        <a href="#" className={styles.socialLink}>Twitter</a>
        <a href="#" className={styles.socialLink}>LinkedIn</a>
        <a href="#" className={styles.socialLink}>GitHub</a>
      </div>
    </footer>
  );
}
