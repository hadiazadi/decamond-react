import React from "react";

interface ElectricalCardProps {
  imageSrc?: string;
  title?: string;
  sourceFile?: string;
}

const ElectricalCard: React.FC<ElectricalCardProps> = ({
  imageSrc = "/images/3-1-1-02.jpg",
  title = "Electrical",
  sourceFile = "Electrical.docx",
}) => {
  const products = [
    "Generators",
    "Lighting & auxiliary panels (EX.Proof)",
    "Explosion proof LV motors",
    "Lamps (Fluorescent, Metalhalide, Sodium)",
    "Electrical cables",
    "Local control station / Push buttons",
    "Fire stop",
    "Electrical meters",
    "Cable termination & joints",
    "Battery systems",
    "MV switchgear",
    "UPS / DC charger / inverter",
    "LV switchgear",
    "Capacitor bank / power capacitor",
    "GIS",
    "Junction box (Industrial & Explosion proof)",
    "Circuit breaker, Isolated switch, Contactor",
    "Electrical tracing",
    "Protection relay",
    "Cable glands",
    "Auxiliary relay CT/PT",
    "Bus duct",
    "Fuse",
    "Lightning protection (Surge arrestor)",
    "Transformer",
    "Variable speed drive system (VSDS)",
    "Gas & fire detectors",
  ];

  const partners = [
    "Siemens",
    "ABB",
    "Schneider Electric",
    "Eaton",
    "GE Industrial",
    "Rockwell Automation",
  ];

  return (
    <main className="container">
      <article className="page-card">
        <div className="hero-wrap">
          <img src={imageSrc} alt="Electrical" className="hero" />
        </div>

        <div className="content">
          <h1 className="title">{title}</h1>
          <div className="meta">Source file: {sourceFile}</div>

          <p>
            <strong>Decamond Petro Sazeh</strong> supplies a comprehensive
            selection of electrical products and accessories from top global
            manufacturers, serving oil, gas, petrochemical, and industrial
            projects worldwide.
          </p>

          <h3>Electrical Products</h3>
          <ul>
            {products.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3>Global Partners</h3>
          <div className="partners">
            {partners.map((p) => (
              <span key={p} className="partner">
                {p}
              </span>
            ))}
          </div>

          <div className="actions">
            <button
              onClick={() =>
                alert("Inquiry sent for electrical products.")
              }
              className="btn"
            >
              Request Quote
            </button>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert(`Downloading: ${sourceFile}`);
              }}
              className="btn alt"
            >
              Download Spec
            </a>
          </div>
        </div>
      </article>

      <style>{`
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem 1rem;
          color: #eaeaea;
          background: linear-gradient(180deg, #0b1320, #1a2233);
          font-family: 'Segoe UI', Arial, sans-serif;
          line-height: 1.6;
        }

        .page-card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 4px 14px rgba(0,0,0,0.3);
          margin-bottom: 2rem;
        }

        .hero-wrap {
          width: 100%;
          overflow: hidden;
          max-height: 400px;
        }

        .hero {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .content {
          padding: 2rem;
        }

        .title {
          color: #2cd4a6;
          font-size: 1.8rem;
          margin-bottom: 0.3rem;
        }

        .meta {
          color: rgba(255,255,255,0.6);
          margin-bottom: 1.5rem;
          font-size: 0.9rem;
        }

        h3 {
          color: #4aa3ff;
          margin-top: 1.5rem;
        }

        ul {
          margin: 1rem 0;
          padding-left: 1.2rem;
        }

        li {
          margin-bottom: 0.4rem;
          color: #d4d7dd;
        }

        .partners {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          margin-top: 0.8rem;
        }

        .partner {
          background: rgba(255,255,255,0.08);
          padding: 0.5rem 1rem;
          border-radius: 6px;
          font-weight: 600;
        }

        .actions {
          margin-top: 2rem;
          display: flex;
          gap: 1rem;
        }

        .btn {
          background: #2cd4a6;
          color: #0b1320;
          padding: 0.6rem 1.2rem;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }

        .btn:hover {
          background: #26b38f;
        }

        .btn.alt {
          background: #4aa3ff;
          color: #fff;
        }

        @media (max-width: 900px) {
          .content {
            padding: 1.2rem;
          }
          .title {
            font-size: 1.4rem;
          }
        }
      `}</style>
    </main>
  );
};

export default ElectricalCard;
