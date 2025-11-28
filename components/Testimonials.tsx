import styles from "./Testimonials.module.css";

export default function Testimonials() {
  const testimonials = [
    { name: "Sarah Khan", text: "A game changer for my workflow!", img: "/image.png" },
    { name: "Muzahid Saifi", text: "Incredible speed and reliability.", img: "/college-saifi.jpg" },
    { name: "Ayesha Patel", text: "AI features are insanely useful.", img: "/ayesha.png" },
  ];

  return (
    <section className={styles.testimonialsSection}>
      <div className={styles.testimonialsOverlay}></div>
      <h2 className={styles.testimonialsHeading}>What People Say</h2>
      <div className={styles.testimonialsContainer}>
        {testimonials.map((t, i) => (
          <div key={i} className={styles.testimonialCard}>
            <img src={t.img} alt={t.name} className={styles.testimonialImage} />
            <p className={styles.testimonialText}>"{t.text}"</p>
            <h4 className={styles.testimonialName}>{t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
