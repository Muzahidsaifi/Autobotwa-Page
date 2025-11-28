import styles from "./Pricing.module.css";

export default function Pricing() {
  const plans = [
    { title: "Basic", price: "$0", features: ["AI templates", "Basic support", "1 project"] },
    { title: "Pro", price: "$29", features: ["Advanced AI", "Priority support", "5 projects"] },
    { title: "Enterprise", price: "$99", features: ["Full AI suite", "Dedicated support", "Unlimited projects"] },
  ];

  return (
    <section className={styles.pricingSection}>
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className={styles.pricingHeading}>Pricing Plans</h2>
        <div className={styles.plansContainer}>
          {plans.map((plan, i) => (
            <div key={i} className={styles.planCard}>
              <h3 className={styles.planTitle}>{plan.title}</h3>
              <p className={styles.planPrice}>{plan.price}</p>
              <ul className={styles.planFeatures}>
                {plan.features.map((f, idx) => (
                  <li key={idx}>{f}</li>
                ))}
              </ul>
              <button className={styles.planButton}>Choose Plan</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
