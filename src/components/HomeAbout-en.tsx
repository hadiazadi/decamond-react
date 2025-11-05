import React from "react";

const HomeAbout: React.FC = () => {
  return (
    <main style={styles.container}>
      <article style={styles.card}>
        <div style={styles.content}>
          <h1 style={styles.title}>1 &amp; 2 – Home, About Us</h1>
          <div style={styles.meta}>
            Source file: 1 and 2-Home, About us.docx
          </div>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>1 – Home</h2>
            <p style={styles.text}>
              Decamond Petro Sazeh is a global supplier in Oil and Gas field,
              on-shore/off-shore plants, Mining, Power, and Water Industry with
              full responsibility for installation, commissioning, and
              maintenance. Established and headquartered in Tehran, Iran.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>2 – About Us</h2>

            <h3 style={styles.subTitle}>2-1 – Introduction</h3>
            <p style={styles.text}>
              Decamond Petro Sazeh Company, with many years of experience, is
              proud to be active in several major projects including procurement
              and construction of gas and petrochemical projects, refineries,
              power plants, mining, and water industries. The company provides
              technical and engineering services using modern project supply
              management and consultancy methods, backed by extensive experience
              and advanced planning.
            </p>

            <p style={styles.text}>
              We are also one of the leading stockists and suppliers for piping
              and valve projects. We have successfully served both domestic and
              international industries in Offshore-Onshore, Petrochemical,
              Drilling, Marine, and Energy-Power sectors. Our highly trained and
              experienced management team and techno-commercial sales engineers
              ensure optimal support at every project stage, understanding
              client needs and offering the best technical and commercial
              solutions.
            </p>

            <p style={styles.text}>
              We value our clients’ need for quality products, reliable service,
              and strong guarantees. Our global network and extensive experience
              enhance our understanding of client requirements, and we strive to
              develop lasting relationships with clients, vendors, and partners
              through the highest levels of service.
            </p>

            <h3 style={styles.subTitle}>2-2 – Mission, Vision and Values</h3>
            <p style={styles.text}>
              Decamond Petro Sazeh aims to strengthen its solid position in the
              high-end market segment of oil, gas, chemical, petrochemical,
              mining, water, and power generation industries. We aspire to be a
              strategic business partner and a “platinum service provider” by
              distinguishing ourselves through quality, capability, and
              flexibility to meet the evolving needs of our customers.
            </p>
            <p style={styles.text}>
              The development of human capital is at the core of our commitment
              to delivering world-class products and services. To achieve our
              corporate goals, we focus on recruiting, retaining, and supporting
              a diverse and dynamic workforce, both locally and globally.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
};

// 🎨 استایل‌ها (CSS-in-JS)
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "50px 20px",
    background: "linear-gradient(180deg, #f7f9fc 0%, #eef1f8 100%)",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    background: "#fff",
    borderRadius: "18px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
    padding: "40px",
    maxWidth: "1000px",
    width: "100%",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  content: {
    animation: "fadeIn 0.8s ease-in-out",
  },
  title: {
    fontSize: "2.2rem",
    fontWeight: 700,
    color: "#1a237e",
    borderBottom: "3px solid #3949ab",
    paddingBottom: "10px",
    marginBottom: "20px",
  },
  meta: {
    color: "#5c6bc0",
    fontSize: "0.9rem",
    marginBottom: "30px",
  },
  section: {
    marginBottom: "40px",
  },
  sectionTitle: {
    fontSize: "1.5rem",
    fontWeight: 600,
    color: "#283593",
    marginBottom: "10px",
  },
  subTitle: {
    fontSize: "1.2rem",
    fontWeight: 600,
    color: "#3949ab",
    marginTop: "25px",
    marginBottom: "8px",
  },
  text: {
    fontSize: "1rem",
    lineHeight: 1.8,
    color: "#333",
    marginBottom: "12px",
    textAlign: "justify",
  },
};

export default HomeAbout;
