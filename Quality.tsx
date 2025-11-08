import React from "react";

const Quality: React.FC = () => {
  return (
    <main style={styles.container}>
      <article style={styles.card}>
        <div style={styles.content}>
          <h1 style={styles.title}>Quality</h1>
          <div style={styles.meta}>Source file:Quality.docx</div>

          <section>
            <h2 style={styles.sectionTitle}>QUALITY POLICY</h2>
            <p style={styles.text}>
              Our Quality Policy is to become the market leader in supplying and
              servicing high-tech products such as Gas Turbine, Turbo
              Compressor/Generator, Steam Turbine, and similar equipment. We also
              supply raw materials for piping, mechanical, and electrical
              products while maintaining integrity and customer satisfaction.
            </p>
            <p style={styles.text}>Also included in our policy is to:</p>
            <ul style={styles.list}>
              <li>Provide the most competitive and comprehensive package</li>
              <li>Adhere to the documented Quality Management System</li>
              <li>Execute all contracts within the defined time frame</li>
              <li>Reduce non-conformances to zero</li>
              <li>Meet or exceed customer requirements</li>
              <li>Upgrade employee skills through continuous training</li>
            </ul>
          </section>

          <section>
            <h2 style={styles.sectionTitle}>QUALITY ASSURANCE</h2>
            <p style={styles.text}>
              Decamond Petro Sazeh adopts international practices of Quality
              Assurance and has been certified to ISO-9001:2015. Regular audits
              ensure alignment with modern standards and customer satisfaction.
            </p>
            <p style={styles.text}>
              We also provide technical documentation and final dossiers,
              including:
            </p>
            <ul style={styles.list}>
              <li>Project specific Quality Plan</li>
              <li>Inspection and Test Plan</li>
              <li>Manufacturing and Testing Procedures</li>
              <li>Welding Procedure Specifications (WPS)</li>
              <li>Procedure Qualification Record (PQR) & WPQ</li>
              <li>NDT Procedures & Reports</li>
              <li>
                Material Test Certificates (DIN 50049 or EN 10204 types 2.1–3.2)
              </li>
            </ul>
          </section>

          <section>
            <h2 style={styles.sectionTitle}>QUALITY CONTROL</h2>
            <p style={styles.text}>
              We adhere to international quality standards emphasizing customer
              needs and satisfaction. Our products meet ISO, API, and ASME
              standards, supported by a professional QA/QC team.
            </p>
            <p style={styles.text}>
              All stages affecting quality are monitored by qualified personnel
              using certified laboratories.
            </p>
            <p style={styles.text}>Tests may include:</p>
            <ul style={styles.list}>
              <li>Tensile Test</li>
              <li>Bending, Flattening, Flaring Test</li>
              <li>Hardness Test</li>
              <li>Impact Test</li>
              <li>Chemical Analysis</li>
              <li>Metallographic Examination</li>
              <li>Corrosion Tests (Huey, Strauss, Pitting, HIC, SSC, SWC)</li>
              <li>X-Ray</li>
              <li>Ultrasonic Examination</li>
              <li>Magnetic Particle Examination</li>
              <li>Dye Penetrant Testing</li>
              <li>Final Visual and Dimensional Inspection</li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
};

// 🌑 DARK THEME STYLES
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "center",
    background: "linear-gradient(180deg, #0a0f1a 0%, #0d1b2a 100%)",
    padding: "40px 20px",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', sans-serif",
    color: "#e2e8f0",
  },
  card: {
    marginTop: "100px",
    background: "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
    borderRadius: "20px",
    boxShadow: "0 10px 35px rgba(0,0,0,0.8)",
    maxWidth: "1000px",
    width: "100%",
    padding: "40px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  content: {
    animation: "fadeIn 0.8s ease-in-out",
  },
  title: {
    fontSize: "2.2rem",
    fontWeight: 700,
    color: "#38bdf8",
    borderBottom: "3px solid #60a5fa",
    paddingBottom: "10px",
    marginBottom: "20px",
  },
  meta: {
    color: "#94a3b8",
    fontSize: "0.9rem",
    marginBottom: "25px",
  },
  sectionTitle: {
    fontSize: "1.3rem",
    fontWeight: 600,
    color: "#93c5fd",
    marginTop: "30px",
    marginBottom: "10px",
  },
  text: {
    fontSize: "1rem",
    lineHeight: 1.8,
    color: "#cbd5e1",
    marginBottom: "12px",
  },
  list: {
    marginLeft: "20px",
    color: "#e2e8f0",
    lineHeight: 1.8,
  },
};

export default Quality;
