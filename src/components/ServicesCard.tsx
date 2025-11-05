import React from "react";

const ServicesCard: React.FC = () => {
  return (
    <main style={styles.container}>
      <article style={styles.card}>
        <div style={styles.content}>
          <h1 style={styles.title}>Services</h1>
          <div style={styles.meta}>Source file:Services.docx</div>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Project Management</h2>
            <p style={styles.text}>
              Decamond Petro Sazeh can support the project in field of
              engineering, procurement, fabrication, construction,
              pre-commissioning, maintenance and project management. We also
              specialize in High-Tech products such as Gas Turbine, Turbo
              Compressor/Generator, Steam Turbine, and similar products. We
              supply raw materials of piping, mechanical, and electrical
              products while maintaining the integrity of purpose from the first
              material take-off until the final site requirements.
            </p>
            <p style={styles.text}>
              Since we specialize in Project Supply Management, we are able to
              supply goods throughout the complete procurement stage. Our
              systems and processes allow managers and engineers to act as a
              single, effective unit—ensuring timely delivery with strong
              commitment to health, safety, and the environment.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>
              Maintenance, Repair and Operations (MRO)
            </h2>
            <p style={styles.text}>
              We hold inventory for clients that can be used on a daily basis
              including:
            </p>
            <ul style={styles.list}>
              <li>Preventive maintenance</li>
              <li>Operational maintenance</li>
              <li>Corrective maintenance</li>
              <li>Adaptive maintenance</li>
              <li>Documentation</li>
            </ul>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Documentation System</h2>
            <p style={styles.text}>
              Each project related to purchase order or installation,
              commissioning and maintenance gets a file folder with these
              subfolders:
            </p>
            <div style={styles.grid}>
              {[
                "Owner Authorization",
                "Bidding & Contract Documents",
                "Insurance Certificates",
                "Bonds",
                "Drawings",
                "Specifications",
                "Addenda",
                "Submittals",
                "Shop Drawings",
                "Design Clarifications",
                "Baseline Schedule",
                "Schedule Revisions",
                "Permits",
                "Meeting Minutes",
                "Payment Requests",
                "Correspondence",
                "Progress Reports",
                "Progress Photographs",
                "Change Orders",
                "Substantial Completion",
                "Punch List - Final Completion",
                "Certificate Of Occupancy",
                "Maintenance And Operating Manuals",
                "Guarantees - Warranties",
                "As-Built Documents",
              ].map((item) => (
                <div key={item} style={styles.item}>
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section style={styles.section}>
            <p style={styles.text}>
              We offer this documentation system not because we think we know it
              all, but because it’s simple, effective, and proven to work. We
              invite you to share your suggestions or improvements.
            </p>
            <p style={styles.text}>
              We are always looking for better systems, techniques, and
              knowledge that help us serve our clients more effectively.
            </p>
          </section>

          <footer style={styles.footer}>
            <button
              style={styles.button}
              onClick={() => alert("Request sent successfully.")}
            >
              Request Service
            </button>
            <a
              href="#download"
              style={styles.link}
              onClick={(e) => {
                e.preventDefault();
                alert("Download: 5-Services.docx");
              }}
            >
              Download spec
            </a>
          </footer>
        </div>
      </article>
    </main>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "2rem",
    background: "#f8fafc",
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial",
  },
  card: {
    marginTop:"100px",
    width: "100%",
    maxWidth: "1000px",
    background: "#fff",
    borderRadius: "14px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    padding: "2.5rem",
  },
  content: { color: "#1e293b" },
  title: { fontSize: "2rem", fontWeight: 700, marginBottom: "0.4rem" },
  meta: { color: "#64748b", marginBottom: "1.2rem", fontSize: "0.9rem" },
  section: { marginBottom: "1.5rem" },
  sectionTitle: {
    fontSize: "1.2rem",
    fontWeight: 600,
    marginBottom: "0.5rem",
    color: "#0f172a",
  },
  text: { marginBottom: "0.8rem", lineHeight: 1.7 },
  list: { paddingLeft: "1.5rem", lineHeight: 1.6 },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "0.5rem",
    marginTop: "0.6rem",
  },
  item: {
    background: "#f9fafb",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "8px 12px",
    fontSize: "0.95rem",
  },
  footer: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "1rem",
    marginTop: "1.5rem",
  },
  button: {
    background: "linear-gradient(90deg,#2563eb,#60a5fa)",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
  },
  link: {
    color: "#2563eb",
    textDecoration: "underline",
    fontWeight: 500,
    cursor: "pointer",
  },
};

export default ServicesCard;
