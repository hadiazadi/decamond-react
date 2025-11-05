import React from "react";

const Quality: React.FC = () => {
  return (
    <main style={styles.container}>
      <article style={styles.card}>
        <div style={styles.content}>
          <h1 style={styles.title}>6-Quality</h1>
          <div style={styles.meta}>Source file: 6-Quality.docx</div>

          <section>
            <h2 style={styles.sectionTitle}>6-1 QUALITY POLICY</h2>
            <p style={styles.text}>
              Our Quality Policy is to become the Market leader in the Supply and
              Services of High-Tech products such as Gas Turbine, Turbo
              Compressor/Generator, Steam Turbine and similar products also in
              the supply of raw material of piping, mechanical, electrical
              products while maintaining the integrity of purpose with customers
              and employees alike.
            </p>
            <p style={styles.text}>Also included in our policy is to:</p>
            <ul style={styles.list}>
              <li>Provide the most competitive and comprehensive package</li>
              <li>Adhere to the documented Quality Management System</li>
              <li>Execute all contracts within the defined time frame</li>
              <li>Reduce non-conformances to zero</li>
              <li>Meet or exceed customer requirements</li>
              <li>Upgrade the skill level of employees through training</li>
            </ul>
          </section>

          <section>
            <h2 style={styles.sectionTitle}>6-2 QUALITY ASSURANCE</h2>
            <p style={styles.text}>
              Decamond Petro Sazeh adopts international practices of
              implementing and adhering to a Quality Assurance System (process
              based approach) & has been certified to ISO-9001:2015. Periodic
              checks ensure the system aligns with the latest quality trends and
              emphasizes customer satisfaction.
            </p>
            <p style={styles.text}>
              We also provide technical documentation and final data dossiers
              depending on client requests, including:
            </p>
            <ul style={styles.list}>
              <li>Project specific Quality plan</li>
              <li>Inspection and test plan</li>
              <li>Manufacturing and testing procedures</li>
              <li>Welding procedure specifications (WPS)</li>
              <li>Procedure Qualification Record (PQR) & WPQ</li>
              <li>NDT procedures & reports</li>
              <li>
                Material test certificates (DIN 50049 or EN 10204 types 2.1–3.2)
              </li>
            </ul>
          </section>

          <section>
            <h2 style={styles.sectionTitle}>6-3 QUALITY CONTROL</h2>
            <p style={styles.text}>
              We adhere to the latest quality standards emphasizing customer
              needs and satisfaction. Our products meet international standards
              such as ISO, API & ASME, supported by efficient procurement and
              project management teams.
            </p>
            <p style={styles.text}>
              Decamond Petro Sazeh ensures that all stages affecting product
              quality are monitored and controlled by competent personnel.
            </p>
            <p style={styles.text}>
              Tests performed with qualified laboratories may include:
            </p>
            <ul style={styles.list}>
              <li>Tensile test</li>
              <li>Bending, Flattening, Flaring test</li>
              <li>Hardness test</li>
              <li>Impact test</li>
              <li>Chemical analysis</li>
              <li>Metallographic examination</li>
              <li>
                Corrosion tests (Huey, Strauss, Pitting, Crevice, HIC, SSC, SWC)
              </li>
              <li>X-Ray</li>
              <li>Ultrasonic examination</li>
              <li>Magnetic particle examination</li>
              <li>Dye Penetrate testing</li>
              <li>Final visual and dimensional examination</li>
            </ul>
          </section>
        </div>
      </article>
    </main>
  );
};

// 🎨 استایل‌های داخلی (CSS-in-JS)
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "center",
    background: "linear-gradient(180deg, #f8f9fc 0%, #eef2f8 100%)",
    padding: "40px 20px",
    minHeight: "100vh",
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    marginTop:"100px",
    background: "#fff",
    borderRadius: "20px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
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
    color: "#1a237e",
    borderBottom: "3px solid #3949ab",
    paddingBottom: "10px",
    marginBottom: "20px",
  },
  meta: {
    color: "#5c6bc0",
    fontSize: "0.9rem",
    marginBottom: "25px",
  },
  sectionTitle: {
    fontSize: "1.3rem",
    fontWeight: 600,
    color: "#283593",
    marginTop: "30px",
    marginBottom: "10px",
  },
  text: {
    fontSize: "1rem",
    lineHeight: 1.7,
    color: "#333",
    marginBottom: "12px",
  },
  list: {
    marginLeft: "20px",
    color: "#444",
    lineHeight: 1.8,
  },
};

export default Quality;
