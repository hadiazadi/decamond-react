import React from "react";

interface PlateSheetCardProps {
  imageSrc?: string;
  title?: string;
  sourceFile?: string;
}

const PlateSheetCard: React.FC<PlateSheetCardProps> = ({
  imageSrc = "/images/4.jpg",
  title = "Plate and Sheet",
  sourceFile = "Plate and Sheet.docx",
}) => {
  const plateTypes = [
    "A36", "A131", "A283", "A529", "A573", "A285", "A572", "A656", "A633", "A709", "A841", "A514", "A515", "A516", "A517", "A588", "A537", "A387",
  ];

  const steelGrades = [
    "S185", "S235", "S275", "S355", "S400", "S420", "S460", "S500",
    "P235", "P275", "P355", "P460",
    "304/304L", "316/316L", "321/321H", "304H", "309/309S", "310/310S", "347/347H",
  ];

  const manufacturers = [
    "ArcelorMittal", "Nippon Steel", "Tata Steel", "SSAB", "POSCO", "ThyssenKrupp",
  ];

  return (
    <main className="plate-root">
      <article className="plate-card">
        <div className="plate-image-wrap">
          <img src={imageSrc} alt="Plate and Sheet" className="plate-image" />
          <div className="plate-overlay">
            <h1 className="plate-overlay-title">{title}</h1>
          </div>
        </div>

        <div className="plate-content">
          <div className="plate-meta">Source file: {sourceFile}</div>

          <p>
            Decamond Petro Sazeh supplies a wide range of plates and sheets across many materials — high nickel alloys, special steels, alloy
            steels, carbon steel and stainless steel. Our products are widely used in oil &amp; gas industries and backed by experienced
            technical personnel ensuring superior product quality.
          </p>

          <h2 className="plate-subtitle">Plate / Sheet Types</h2>
          <ul className="plate-list">
            {plateTypes.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>

          <h2 className="plate-subtitle">Common Steel Grades</h2>
          <ul className="plate-list">
            {steelGrades.map((grade) => (
              <li key={grade}>{grade}</li>
            ))}
          </ul>

          <h2 className="plate-subtitle">Key Manufacturer Partners</h2>
          <div className="plate-grid">
            {manufacturers.map((m) => (
              <div key={m} className="plate-box">{m}</div>
            ))}
          </div>

          <div className="plate-footer">
            <button
              className="plate-btn"
              onClick={() => alert("Request sent: Inquiry about plates and sheets.")}
            >
              Request Quote
            </button>
            <a
              href="#download"
              onClick={(e) => {
                e.preventDefault();
                alert("Pretend download: " + sourceFile);
              }}
              className="plate-link"
            >
              Download Spec
            </a>
          </div>
        </div>
      </article>

      <style>{`
        .plate-root {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 3rem 1rem;
          background: radial-gradient(circle at top left, #0a192f, #000814);
          min-height: 100vh;
          font-family: "Inter", system-ui, sans-serif;
          color: #dbeafe;
        }

        .plate-card {
          background: rgba(17, 25, 40, 0.9);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 20px;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.6);
          overflow: hidden;
          max-width: 1100px;
          width: 100%;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          margin-top: 80px;
        }

        .plate-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 40px rgba(0, 255, 180, 0.15);
        }

        .plate-image-wrap {
          position: relative;
          height: 360px;
          overflow: hidden;
        }

        .plate-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.6;
        }

        .plate-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.3), rgba(10,25,47,0.95));
          display: flex;
          align-items: flex-end;
          justify-content: flex-start;
          padding: 2rem;
        }

        .plate-overlay-title {
          font-size: 2.2rem;
          color: #e2e8f0;
          font-weight: 700;
          text-shadow: 0 4px 12px rgba(0,0,0,0.8);
        }

        .plate-content {
          padding: 2rem 2.5rem;
          color: #cbd5e1;
          line-height: 1.7;
        }

        .plate-meta {
          color: #94a3b8;
          font-size: 0.9rem;
          margin-bottom: 1.5rem;
        }

        .plate-subtitle {
          font-size: 1.25rem;
          color: #2cd4a6;
          margin: 1.5rem 0 0.75rem;
          font-weight: 600;
        }

        .plate-list {
          list-style: disc;
          padding-left: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .plate-list li {
          margin-bottom: 0.3rem;
        }

        .plate-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1rem;
          margin-top: 1rem;
          margin-bottom: 2rem;
        }

        .plate-box {
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          padding: 1rem;
          border-radius: 12px;
          text-align: center;
          font-weight: 600;
          color: #e2e8f0;
          transition: all 0.3s ease;
        }

        .plate-box:hover {
          background: rgba(44,212,166,0.15);
          transform: translateY(-3px);
        }

        .plate-footer {
          display: flex;
          gap: 1rem;
          align-items: center;
          margin-top: 2rem;
        }

        .plate-btn {
          background: linear-gradient(90deg, #2cd4a6, #4aa3ff);
          border: none;
          padding: 10px 18px;
          border-radius: 12px;
          color: white;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 6px 20px rgba(44,212,166,0.3);
          transition: all 0.3s ease;
        }

        .plate-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(74,163,255,0.35);
        }

        .plate-link {
          color: #38bdf8;
          font-weight: 500;
          text-decoration: underline;
          cursor: pointer;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .plate-content { padding: 1.5rem; }
          .plate-image-wrap { height: 240px; }
          .plate-overlay-title { font-size: 1.7rem; }
        }

        @media (max-width: 480px) {
          .plate-footer { flex-direction: column; align-items: flex-start; }
        }
      `}</style>
    </main>
  );
};

export default PlateSheetCard;
