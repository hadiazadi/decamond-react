import React from "react";
import styles from "./RotatingEquipments.module.css";

interface RotatingEquipmentsProps {
  className?: string;
  children?: React.ReactNode;
}

const RotatingEquipments: React.FC<RotatingEquipmentsProps> = ({
  className,
  children,
}) => {
  return (
    <main className={`${styles.container} ${className || ""}`} >
      <header className={styles.header}>
        <h1 >Rotating Equipments</h1>
        {children && <h2 className={styles.subtitle}>{children}</h2>}
      </header>

      <section className={styles.content}>
        <article className={styles.card}>
          <h3>Industrial Gas Turbines</h3>
          <p>
            Industrial gas turbines are widely used in oil and gas applications due
            to their reliability and high efficiency. They are primarily used for
            power generation and mechanical drive applications.
          </p>
        </article>

        <article className={styles.card}>
          <h3>Pumps & Compressors</h3>
          <p>
            Pumps and compressors are vital components in fluid handling systems.
            Our solutions ensure maximum uptime, efficiency, and long-term
            durability in harsh industrial environments.
          </p>
        </article>

        <article className={styles.card}>
          <h3>Maintenance & Services</h3>
          <p>
            We provide full lifecycle support — from installation and commissioning
            to maintenance, troubleshooting, and system upgrades.
          </p>
        </article>
      </section>
    </main>
  );
};

export default RotatingEquipments;
