import React, { useState } from "react";

const ServicesCard: React.FC = () => {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const items = [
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
  ];

  return (
    <main style={styles.container}>
      <article style={styles.card}>
        <div style={styles.content}>
          <h1 style={styles.title}>Services</h1>
          <div style={styles.meta}>Source file: Services.docx</div>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Project Management</h2>
            <p style={styles.text}>
              Decamond Petro Sazeh can support the project in field of
              engineering, procurement, fabrication, construction,
              pre-commissioning, maintenance and project management.
            </p>
            <p style={styles.text}>
              We specialize in Project Supply Management with complete
              procurement and delivery systems ensuring health, safety and
              quality.
            </p>
          </section>

          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>
              Maintenance, Repair and Operations (MRO)
            </h2>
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
            <div style={styles.grid}>
              {items.map((item) => (
                <div
                  key={item}
                  style={{
                    ...styles.item,
                    ...(hoveredItem === item
                      ? {
                          background: "rgba(96,165,250,0.15)",
                          transform: "translateY(-2px)",
                          transition: "all 0.2s ease",
                        }
                      : {}),
                  }}
                  onMouseEnter={() => setHoveredItem(item)}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  {item}
                </div>
              ))}
            </div>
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

// ✅ DARK THEME SAFE STYLES
const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    justifyContent: "center",
    padding: "2rem",
    background: "#0f172a",
    fontFamily:
      "Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial",
    color: "#e2e8f0",
    minHeight: "100vh",
  },
  card: {
    marginTop: "100px",
    width: "100%",
    maxWidth: "1000px",
    background: "linear-gradient(180deg,#1e293b 0%,#0f172a 100%)",
    borderRadius: "14px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.7)",
    padding: "2.5rem",
  },
  content: { color: "#cbd5e1" },
  title: {
    fontSize: "2rem",
    fontWeight: 700,
    marginBottom: "0.4rem",
    color: "#38bdf8",
  },
  meta: { color: "#94a3b8", marginBottom: "1.2rem", fontSize: "0.9rem" },
  section: { marginBottom: "1.8rem" },
  sectionTitle: {
    fontSize: "1.2rem",
    fontWeight: 600,
    marginBottom: "0.6rem",
    color: "#60a5fa",
  },
  text: { marginBottom: "0.8rem", lineHeight: 1.7 },
  list: {
    paddingLeft: "1.5rem",
    lineHeight: 1.6,
    color: "#cbd5e1",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "0.6rem",
    marginTop: "0.6rem",
  },
  item: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "8px",
    padding: "8px 12px",
    fontSize: "0.95rem",
    color: "#e2e8f0",
    transition: "all 0.2s ease",
  },
  footer: {
    display: "flex",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: "1rem",
    marginTop: "1.8rem",
  },
  button: {
    background: "linear-gradient(90deg,#0ea5e9,#38bdf8)",
    color: "#fff",
    padding: "10px 18px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    boxShadow: "0 8px 25px rgba(14,165,233,0.25)",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  link: {
    color: "#93c5fd",
    textDecoration: "underline",
    fontWeight: 500,
    cursor: "pointer",
  },
};

export default ServicesCard;
