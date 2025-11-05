import React from "react";

const InstrumentationCard: React.FC = () => {
  return (
    <main style={styles.container}>
      <article style={styles.pageCard}>
        <div style={styles.heroWrap}>
          <img src="images/3-7.jpg" alt="Instrumentation hero" style={styles.hero} />
        </div>
        <div style={styles.content}>
          <h1 style={styles.title}>Instrumentation</h1>
          <div style={styles.meta}>Source file:Instrumentation.docx</div>
          <p>
            Decamond Petro Sazeh supply a wide range of Instrumentation products and
            accessories from well-known manufacturers that meet the ordered
            requirements to be used in oil and gas industry, subsea application.
            Our products overview is as following:
          </p>

          <ul style={styles.list}>
            <li>Distributed control system ESD/FGS</li>
            <li>Temperature transmitter</li>
            <li>PLC (programmable logic controller)</li>
            <li>Temperature sensor (thermocouple)</li>
            <li>Fire &amp; Gas detection system Metering system</li>
            <li>Temperature switch</li>
            <li>Pressure &amp; diff. pressure transmitter</li>
            <li>Temperature gauge</li>
            <li>Pressure &amp; diff. pressure gauge</li>
            <li>Thermowells</li>
            <li>Pressure &amp; diff. pressure switch Electronic</li>
            <li>Level indicator</li>
            <li>Flow transmitter</li>
            <li>Level meter</li>
            <li>Flow meter</li>
            <li>Level gauge</li>
            <li>Flow switch</li>
            <li>Level switch</li>
            <li>Flow indicator</li>
            <li>Limit switch</li>
            <li>Analyzer system integrator</li>
            <li>PH meters</li>
            <li>Flow gas monitoring system</li>
            <li>Moisture analyzer</li>
            <li>Gas analyzer Fire detector</li>
            <li>Gas detector</li>
            <li>Instrument control system</li>
          </ul>

          <p>Decamond Petro Sazeh global partners in this field are as following:</p>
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
  },
  pageCard: {
    marginTop:"100px",
    maxWidth: "900px",
    width: "100%",
    background: "#fff",
    borderRadius: "16px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    overflow: "hidden",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  heroWrap: {
    width: "100%",
    overflow: "hidden",
  },
  hero: {
    width: "100%",
    height: "auto",
    objectFit: "cover",
  },
  content: {
    padding: "2rem",
    lineHeight: 1.8,
    color: "#334155",
  },
  title: {
    fontSize: "2rem",
    fontWeight: 700,
    marginBottom: "0.5rem",
    color: "#0f172a",
  },
  meta: {
    fontSize: "0.9rem",
    color: "#64748b",
    marginBottom: "1.5rem",
  },
  list: {
    listStyle: "disc",
    paddingLeft: "1.5rem",
    marginBottom: "1.5rem",
  },
};

export default InstrumentationCard;
