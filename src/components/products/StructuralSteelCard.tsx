import React, { JSX } from "react";

interface StructuralSteelCardProps {
  imageSrc?: string;
  title?: string;
  sourceFile?: string;
}

export default function StructuralSteelCard({
  imageSrc = "/images/3-5.jpg",
  title = "Structural Steel",
  sourceFile = "Structural Steel.docx",
}: StructuralSteelCardProps): JSX.Element {
  const steelProducts = [
    "Angles", "Bars", "Flats", "Hollow Sections", "Channels", "Beams", "Pipes",
    "Tubing", "Sheets", "Grating Plates", "Expanded Metal"
  ];

  const materials = ["Carbon Steel", "Stainless Steel", "Aluminum"];

  return (
    <main className="ss-root" aria-label="Structural Steel product card">
      <article className="ss-card">
        <figure className="ss-hero">
          <img src={imageSrc} alt="structural steel hero" className="ss-hero-img" />
        </figure>

        <div className="ss-content">
          <header className="ss-header">
            <h1 className="ss-title">{title}</h1>
            <div className="ss-meta">
              Source file: <span className="ss-meta-file">{sourceFile}</span>
            </div>
          </header>

          <section className="ss-body">
            <p>
              Decamond Petro Sazeh is a complete source for structural steel and
              one of the largest and broadest selections of structural steel products.
            </p>
            <p>
              We are your best source for {steelProducts.join(", ")}. Whether you
              need carbon steel, stainless steel, or aluminum, we have you covered.
            </p>

            <h2 className="ss-subtitle">Structural Steel Products</h2>
            <ul className="ss-tags">
              {steelProducts.map((item) => (
                <li key={item} className="ss-tag">{item}</li>
              ))}
            </ul>

            <h2 className="ss-subtitle">Available Materials</h2>
            <ul className="ss-list">
              {materials.map((m) => (
                <li key={m} className="ss-material">{m}</li>
              ))}
            </ul>

            <footer className="ss-footer">
              <button
                className="ss-cta"
                onClick={() => alert("Inquiry sent for structural steel.")}
              >
                Request Quote
              </button>
              <a
                href="#download"
                className="ss-link"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Download: " + sourceFile);
                }}
              >
                Download spec
              </a>
            </footer>
          </section>
        </div>
      </article>

      <style>{`
        .ss-root {
          display: flex;
          justify-content: center;
          padding: 2rem;
          font-family: "Inter", system-ui, sans-serif;
          background: #0f172a;
          color: #e2e8f0;
          min-height: 100vh;
        }

        .ss-card {
          width: 100%;
          max-width: 1100px;
          background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
          border-radius: 14px;
          box-shadow: 0 8px 40px rgba(0, 0, 0, 0.6);
          overflow: hidden;
          display: grid;
          grid-template-columns: 420px 1fr;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .ss-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 50px rgba(0, 0, 0, 0.7);
        }

        .ss-hero {
          margin: 0;
          background: linear-gradient(90deg, rgba(56,189,248,0.1), rgba(45,212,191,0.08));
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .ss-hero-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .ss-content {
          padding: 28px 30px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        .ss-header {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .ss-title {
          font-size: 1.7rem;
          margin: 0;
          color: #38bdf8; /* آبی روشن */
          letter-spacing: -0.3px;
        }

        .ss-meta {
          font-size: 0.9rem;
          color: #94a3b8;
        }

        .ss-meta-file {
          font-weight: 600;
          color: #38bdf8;
        }

        .ss-body {
          color: #cbd5e1;
          line-height: 1.7;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .ss-subtitle {
          font-size: 1.05rem;
          margin: 12px 0 4px 0;
          color: #60a5fa;
        }

        .ss-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 6px 0 0 0;
          padding: 0;
          list-style: none;
        }

        .ss-tag {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 6px 10px;
          border-radius: 999px;
          font-size: 0.85rem;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .ss-tag:hover {
          background: rgba(96, 165, 250, 0.15);
          transform: translateY(-2px);
        }

        .ss-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          padding: 0;
          margin: 6px 0 0 0;
          list-style: none;
        }

        .ss-material {
          background: rgba(148, 163, 184, 0.1);
          padding: 6px 8px;
          border-radius: 6px;
          border: 1px dashed rgba(255, 255, 255, 0.1);
          font-size: 0.9rem;
          color: #e2e8f0;
        }

        .ss-footer {
          display: flex;
          gap: 12px;
          align-items: center;
          margin-top: 10px;
        }

        .ss-cta {
          background: linear-gradient(90deg, #38bdf8, #0ea5e9);
          border: none;
          padding: 10px 18px;
          border-radius: 10px;
          color: white;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 25px rgba(14, 165, 233, 0.25);
          transition: transform 0.16s ease, box-shadow 0.2s ease;
        }

        .ss-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(14, 165, 233, 0.35);
        }

        .ss-link {
          font-size: 0.95rem;
          color: #93c5fd;
          text-decoration: underline;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .ss-link:hover {
          color: #38bdf8;
        }

        @media (max-width: 980px) {
          .ss-card {
            grid-template-columns: 1fr;
          }
          .ss-hero {
            height: 220px;
          }
        }

        @media (max-width: 520px) {
          .ss-root {
            padding: 1rem;
          }
          .ss-hero {
            height: 160px;
          }
          .ss-title {
            font-size: 1.3rem;
          }
        }
      `}</style>
    </main>
  );
}
