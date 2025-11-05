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
    <main className="fs-root" aria-label="Fire and Safety product card">
      <article className="fs-card">
        <figure className="fs-hero">
          <img src={imageSrc} alt="fire and safety hero" className="fs-hero-img" />
        </figure>

        <div className="fs-content">
          <header className="fs-header">
            <h1 className="fs-title">{title}</h1>
            <div className="fs-meta">Source file: <span className="fs-meta-file">{sourceFile}</span></div>
          </header>

          <section className="fs-body">
            <p>
              Decamond Petro Sazeh have a dedicated team of well qualified and experienced personnel to look after the entire marketing
              regarding fire and safety equipment. Below is the categorized product overview.
            </p>

            <div className="fs-columns">
              <div className="fs-column">
                <h2 className="fs-subtitle">Personnel Protection</h2>
                <ul className="fs-list">
                  {personnelProtection.map((p) => (
                    <li key={p} className="fs-item">{p}</li>
                  ))}
                </ul>
              </div>

              <div className="fs-column">
                <h2 className="fs-subtitle">Fire Fighting & Equipment</h2>
                <ul className="fs-list">
                  {fireEquipment.map((f) => (
                    <li key={f} className="fs-item">{f}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h2 className="fs-subtitle">Additional Equipment</h2>
            <ul className="fs-list fs-grid">
              {additional.map((a) => (
                <li key={a} className="fs-item">{a}</li>
              ))}
            </ul>

            <footer className="fs-footer">
              <button className="fs-cta" onClick={() => alert("Inquiry sent for fire & safety products.")}>Request Quote</button>
              <a href="#download" className="fs-link" onClick={(e) => { e.preventDefault(); alert('Download: ' + sourceFile); }}>Download spec</a>
            </footer>
          </section>
        </div>
      </article>

      <style>{`
        .fs-root{display:flex;justify-content:center;padding:2rem;font-family:Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;}
        .fs-card{width:100%; max-width:1100px;background:linear-gradient(180deg,#ffffff 0%,#fbfdff 100%);border-radius:14px;box-shadow:0 10px 30px rgba(10,20,30,0.08);overflow:hidden;display:grid;grid-template-columns:420px 1fr;gap:1px}

        .fs-hero{margin:0;background:linear-gradient(90deg,rgba(255,94,87,0.04),rgba(255,183,77,0.03));display:flex;align-items:center;justify-content:center}
        .fs-hero-img{width:100%;height:100%;object-fit:cover;display:block}

        .fs-content{padding:28px 30px;display:flex;flex-direction:column;gap:16px}
        .fs-header{display:flex;flex-direction:column;gap:6px}
        .fs-title{font-size:1.6rem;margin:0;color:#0b2130;letter-spacing:-0.2px}
        .fs-meta{font-size:0.9rem;color:#6b7787}
        .fs-meta-file{font-weight:600;color:#b13b2b}

        .fs-body{color:#273142;line-height:1.6;display:flex;flex-direction:column;gap:12px}
        .fs-subtitle{font-size:1rem;margin:8px 0 6px 0;color:#0b2b44;font-weight:600}

        .fs-columns{display:flex;gap:18px}
        .fs-column{flex:1}

        .fs-list{list-style:disc inside;margin:6px 0;padding:0}
        .fs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px}
        .fs-item{background:#fff7f6;padding:8px 10px;border-radius:8px;border:1px solid rgba(177,59,43,0.06)}

        .fs-footer{display:flex;gap:12px;align-items:center;margin-top:8px}
        .fs-cta{background:linear-gradient(90deg,#ff6b6b,#ffb86b);border:none;padding:10px 16px;border-radius:10px;color:white;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(255,107,107,0.12);transition:transform .16s ease}
        .fs-cta:hover{transform:translateY(-3px)}
        .fs-link{font-size:0.95rem;color:#b13b2b;text-decoration:underline;cursor:pointer}

        @media (max-width:980px){
          .fs-card{grid-template-columns:1fr}
          .fs-columns{flex-direction:column}
          .fs-hero{height:220px}
        }
        @media (max-width:520px){
          .fs-root{padding:1rem}
          .fs-hero{height:160px}
          .fs-title{font-size:1.25rem}
        }

        @media (prefers-color-scheme: dark){
          .fs-card{background:linear-gradient(180deg,#071422,#061620);box-shadow:0 10px 30px rgba(0,0,0,0.6)}
          .fs-title{color:#e6f0ff}
          .fs-body{color:#bcd3ea}
          .fs-item{background:rgba(255,255,255,0.02);border-color:rgba(255,255,255,0.04)}
        }
      `}</style>
    </main>
  );
}
