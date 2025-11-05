import React, { JSX } from "react";

interface ElectricalCardProps {
  imageSrc?: string;
  title?: string;
  sourceFile?: string;
}

export default function ElectricalCard({
  imageSrc = "/images/3-1-1-02.jpg",
  title = "3-6-Electrical",
  sourceFile = "3-6-Electrical.docx",
}: ElectricalCardProps): JSX.Element {
  const products = [
    "Generators",
    "Lighting & auxiliary, Panels / lighting fixture (EX.Proof)",
    "Explosion proof LV motors",
    "Lamps (Fluorescent, Metalhalide, Sodium)",
    "Electrical cable",
    "Local control station/Push buttons (Explosion proof/Industrial)",
    "Fire stop",
    "Terminal Electrical meter",
    "Cable termination & joints",
    "Battery",
    "MV switchgear",
    "UPS/DC charger/inverter",
    "LV switchgear",
    "Capacitor bank/power capacitor",
    "GIS",
    "Junction box (Industrial & Explosion proof)",
    "Circuit breaker, isolated switch, Contactor",
    "Electrical tracing",
    "Protection relay",
    "Cable glands (Industrial & Explosion proof)",
    "Auxiliary relay CT/PT",
    "Bus duct",
    "Fuse",
    "Lighting protection (Surge arrestor)",
    "Transformer",
    "Variable speed drive system (VSDS)",
    "Lighting & auxiliary, Panels / lighting fixture (Industrial)",
    "Gas & fire detectors",
  ];

  const partners = [
    "Siemens", "ABB", "Schneider Electric", "Eaton", "GE Industrial", "Rockwell Automation"
  ];

  return (
    <main className="el-root" aria-label="Electrical product card">
      <article className="el-card">
        <figure className="el-hero">
          <img src={imageSrc} alt="electrical hero" className="el-hero-img" />
        </figure>

        <div className="el-content">
          <header className="el-header">
            <h1 className="el-title">{title}</h1>
            <div className="el-meta">Source file: <span className="el-meta-file">{sourceFile}</span></div>
          </header>

          <section className="el-body">
            <p>
              Decamond Petro Sazeh supplies a wide range of instrumentation products and accessories from well-known manufacturers that meet industry requirements — serving the oil, gas, and subsea sectors.
            </p>
            <p>Our product overview includes the following categories:</p>

            <h2 className="el-subtitle">Electrical Products</h2>
            <ul className="el-list">
              {products.map((item) => (
                <li key={item} className="el-item">{item}</li>
              ))}
            </ul>

            <h2 className="el-subtitle">Global Partners</h2>
            <p>Decamond Petro Sazeh’s global partners in this field include:</p>
            <div className="el-grid">
              {partners.map((p) => (
                <div key={p} className="el-partner">{p}</div>
              ))}
            </div>

            <footer className="el-footer">
              <button className="el-cta" onClick={() => alert("Inquiry sent for electrical products.")}>Request Quote</button>
              <a href="#download" className="el-link" onClick={(e) => { e.preventDefault(); alert('Download: ' + sourceFile); }}>Download spec</a>
            </footer>
          </section>
        </div>
      </article>

      <style>{`
        .el-root{display:flex;justify-content:center;padding:2rem;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial;}
        .el-card{width:100%;max-width:1100px;background:linear-gradient(180deg,#ffffff 0%,#f9fcff 100%);border-radius:14px;box-shadow:0 8px 30px rgba(12,20,30,0.08);overflow:hidden;display:grid;grid-template-columns:420px 1fr;gap:1px;}

        .el-hero{margin:0;background:linear-gradient(90deg,rgba(74,163,255,0.06),rgba(44,212,166,0.04));display:flex;align-items:center;justify-content:center;}
        .el-hero-img{width:100%;height:100%;object-fit:cover;display:block;}

        .el-content{padding:28px 30px;display:flex;flex-direction:column;gap:18px;}
        .el-header{display:flex;flex-direction:column;gap:6px;}
        .el-title{font-size:1.6rem;margin:0;color:#091423;letter-spacing:-0.2px;}
        .el-meta{font-size:0.9rem;color:#6b7787;}
        .el-meta-file{font-weight:600;color:#1f4a7a;}

        .el-body{color:#273142;line-height:1.6;display:flex;flex-direction:column;gap:12px;}
        .el-subtitle{font-size:1rem;margin:8px 0 4px 0;color:#0b2b44;font-weight:600;}

        .el-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;padding:0;margin:10px 0;list-style:disc inside;color:#1c2a3d;}
        .el-item{background:#f7fafd;border-radius:8px;padding:6px 10px;border:1px solid rgba(15,54,93,0.06);transition:all .15s ease;}
        .el-item:hover{transform:translateY(-2px);box-shadow:0 3px 8px rgba(15,54,93,0.06);}

        .el-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:8px;}
        .el-partner{background:#fff;border:1px solid rgba(12,20,30,0.05);padding:10px;border-radius:10px;font-weight:600;text-align:center;box-shadow:0 4px 18px rgba(8,20,40,0.04);}

        .el-footer{display:flex;gap:12px;align-items:center;margin-top:10px;}
        .el-cta{background:linear-gradient(90deg,#2cd4a6,#4aa3ff);border:none;padding:10px 16px;border-radius:10px;color:white;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(74,163,255,0.12);transition:transform .16s ease;}
        .el-cta:hover{transform:translateY(-3px);}
        .el-link{font-size:0.95rem;color:#1f4a7a;text-decoration:underline;cursor:pointer;}

        @media (max-width:980px){
          .el-card{grid-template-columns:1fr;}
          .el-hero{height:220px;}
        }
        @media (max-width:520px){
          .el-root{padding:1rem;}
          .el-hero{height:160px;}
          .el-title{font-size:1.25rem;}
        }

        @media (prefers-color-scheme: dark){
          .el-card{background:linear-gradient(180deg,#071422,#061620);box-shadow:0 8px 30px rgba(0,0,0,0.6);}
          .el-title{color:#e6f0ff;}
          .el-body{color:#bcd3ea;}
          .el-item{background:rgba(255,255,255,0.02);border-color:rgba(255,255,255,0.04);}
        }
      `}</style>
    </main>
  );
}
