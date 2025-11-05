import React, { JSX } from "react";

interface FireSafetyCardProps {
  imageSrc?: string;
  title?: string;
  sourceFile?: string;
}

export default function FireSafetyCard({
  imageSrc = "/images/3-8.jpg",
  title = "3-8-Fire and Safety",
  sourceFile = "3-8-Fire and Safety.docx",
}: FireSafetyCardProps): JSX.Element {
  const personnelProtection = [
    "Fire Fighting Helmet",
    "Protective Clothing",
    "Protective Gloves",
    "Protective Boots",
    "Mask and Hardness",
    "Self-Contained Breathing Suit",
    "Air Trolley",
    "Air Cylinder",
  ];

  const fireEquipment = [
    "Fire pump set (Jockey, Electric and Diesel pump)",
    "Fire Extinguishers (CO2, foam, Dry powder, Water)",
    "Fire hose reel with cabinets",
    "Sprinkler systems",
    "Fire hydrant",
    "Power Generators",
    "High Performance Fans",
    "Submersible Pumps",
    "Thermal Imaging Cameras",
    "Nozzles and Monitors",
    "LED Lighting Systems",
  ];

  const additional = [
    "Alarm and warning devices and control panel",
    "Fittings, couplings, proportioner",
    "Respiratory and chemical protection, measurement technology",
    "Electrical equipment",
    "Smoke/ Heat detectors",
    "Industrial Siren",
  ];

  return (
    <div className="container">
      <article className="page-card">
        <div className="hero-wrap">
          <img src={imageSrc} alt="fire and safety" className="hero" />
        </div>

        <div className="content">
          <h1 className="title">{title}</h1>
          <div className="meta">Source file: {sourceFile}</div>

          <p>
            Decamond Petro Sazeh has a dedicated team of qualified and experienced personnel to handle all marketing and support for fire and safety equipment. Below is the categorized product overview.
          </p>

          <div className="columns">
            <div className="col">
              <h3>Personnel Protection</h3>
              <ul>
                {personnelProtection.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="col">
              <h3>Fire Fighting & Equipment</h3>
              <ul>
                {fireEquipment.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <h3>Additional Equipment</h3>
          <ul className="grid">
            {additional.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="ctaRow">
            <button
              className="btn"
              onClick={() =>
                alert("Inquiry sent for Fire and Safety products.")
              }
            >
              Request Quote
            </button>
            <a
              href="#download"
              className="btn secondary"
              onClick={(e) => {
                e.preventDefault();
                alert("Download: " + sourceFile);
              }}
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
          background: rgba(255, 255, 255, 0.04);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4);
        }

        .hero-wrap {
          width: 100%;
          overflow: hidden;
        }

        .hero {
          width: 100%;
          height: 300px;
          object-fit: cover;
          display: block;
        }

        .content {
          padding: 2rem;
        }

        .title {
          color: #2cd4a6;
          font-size: 1.6rem;
          font-weight: bold;
          margin-bottom: 0.5rem;
        }

        .meta {
          color: #bfc5d3;
          font-size: 0.9rem;
          margin-bottom: 1rem;
        }

        p {
          color: #d4d7dd;
          margin-bottom: 1rem;
        }

        h3 {
          color: #4aa3ff;
          margin: 1rem 0 0.5rem;
        }

        ul {
          list-style: disc inside;
          margin-bottom: 1rem;
        }

        li {
          margin-bottom: 0.4rem;
          color: #d4d7dd;
        }

        .columns {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .col {
          flex: 1 1 45%;
          background: rgba(255, 255, 255, 0.05);
          padding: 1rem;
          border-radius: 8px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 0.8rem;
        }

        .grid li {
          background: rgba(255, 255, 255, 0.05);
          padding: 0.6rem 1rem;
          border-radius: 8px;
        }

        .ctaRow {
          margin-top: 1.5rem;
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .btn {
          background: linear-gradient(90deg, #2cd4a6, #4aa3ff);
          color: #0b1320;
          text-decoration: none;
          padding: 0.6rem 1.2rem;
          border-radius: 6px;
          font-weight: 600;
          transition: background 0.3s, transform 0.2s;
          border: none;
          cursor: pointer;
        }

        .btn:hover {
          transform: translateY(-2px);
          background: linear-gradient(90deg, #26b38f, #4098f7);
        }

        .btn.secondary {
          background: rgba(255, 255, 255, 0.1);
          color: #eaeaea;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .btn.secondary:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        @media (max-width: 768px) {
          .columns {
            flex-direction: column;
          }

          .hero {
            height: 200px;
          }
        }
      `}</style>
    </div>
  );
}
