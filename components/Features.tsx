import styles from "./Features.module.css";

const features = [
  { title: "AI Automation", desc: "Streamline tasks, generate UI components and save time." },
  { title: "Responsive Design", desc: "Optimized layouts for all devices, from mobile to desktop." },
  { title: "Secure & Reliable", desc: "Built with best practices for enterprise-level security." },
];

export default function Features() {
  return (
    <section className={styles.featuresSection}>
      <h2 className={styles.featuresHeading}>Features</h2>
      <div className={styles.featuresContainer}>
        {features.map((f, i) => (
          <div key={i} className={styles.featureCard}>
            <h3 className={styles.featureTitle}>{f.title}</h3>
            <p className={styles.featureDesc}>{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
