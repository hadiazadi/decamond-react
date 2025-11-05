import React, { JSX } from "react";

interface StructuralSteelCardProps {
  imageSrc?: string;
  title?: string;
  sourceFile?: string;
}

export default function StructuralSteelCard({
  imageSrc = "/images/3-5.jpg",
  title = "3-5-Structural Steel",
  sourceFile = "3-5-Structural Steel.docx",
}: StructuralSteelCardProps): JSX.Element {
  const steelProducts = [
    "Angles", "Bars", "Flats", "Hollow Sections", "Channels", "Beams", "Pipes", "Tubing", "Sheets", "Grating Plates", "Expanded Metal"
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
            <div className="ss-meta">Source file: <span className="ss-meta-file">{sourceFile}</span></div>
          </header>

          <section className="ss-body">
            <p>Decamond Petro Sazeh is a complete source for structural steel and one of the largest and broadest selections of structural steel products.</p>
            <p>
              We are your best source for {steelProducts.join(", ")}. Whether you need carbon steel, stainless steel, or aluminum, we have you covered.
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
              <button className="ss-cta" onClick={() => alert("Inquiry sent for structural steel.")}>Request Quote</button>
              <a href="#download" className="ss-link" onClick={(e) => { e.preventDefault(); alert('Download: ' + sourceFile); }}>Download spec</a>
            </footer>
          </section>
        </div>
      </article>

      <style>{`
        .ss-root{display:flex;justify-content:center;padding:2rem;font-family:Inter,ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica Neue,Arial;}
        .ss-card{width:100%;max-width:1100px;background:linear-gradient(180deg,#ffffff 0%,#fbfdff 100%);border-radius:14px;box-shadow:0 8px 30px rgba(12,20,30,0.08);overflow:hidden;display:grid;grid-template-columns:420px 1fr;gap:1px}

        .ss-hero{margin:0;background:linear-gradient(90deg,rgba(74,163,255,0.06),rgba(44,212,166,0.04));display:flex;align-items:center;justify-content:center;}
        .ss-hero-img{width:100%;height:100%;object-fit:cover;display:block;}

        .ss-content{padding:28px 30px;display:flex;flex-direction:column;gap:18px;}
        .ss-header{display:flex;flex-direction:column;gap:6px;}
        .ss-title{font-size:1.6rem;margin:0;color:#091423;letter-spacing:-0.2px;}
        .ss-meta{font-size:0.9rem;color:#6b7787;}
        .ss-meta-file{font-weight:600;color:#1f4a7a;}

        .ss-body{color:#273142;line-height:1.6;display:flex;flex-direction:column;gap:12px;}
        .ss-subtitle{font-size:1rem;margin:8px 0 4px 0;color:#0b2b44;}

        .ss-tags{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 0 0;padding:0;list-style:none;}
        .ss-tag{background:#f1f6fb;border:1px solid rgba(15,54,93,0.06);padding:6px 10px;border-radius:999px;font-size:0.85rem;cursor:default;transition:transform .14s ease;}
        .ss-tag:hover{transform:translateY(-2px);}

        .ss-list{display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:6px 0 0 0;list-style:none;}
        .ss-material{background:transparent;padding:6px 8px;border-radius:6px;border:1px dashed rgba(16,63,97,0.06);font-size:0.9rem;}

        .ss-footer{display:flex;gap:12px;align-items:center;margin-top:10px;}
        .ss-cta{background:linear-gradient(90deg,#2cd4a6,#4aa3ff);border:none;padding:10px 16px;border-radius:10px;color:white;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(74,163,255,0.12);transition:transform .16s ease;}
        .ss-cta:hover{transform:translateY(-3px);}
        .ss-link{font-size:0.95rem;color:#1f4a7a;text-decoration:underline;cursor:pointer;}

        @media (max-width: 980px){
          .ss-card{grid-template-columns:1fr;}
          .ss-hero{height:220px;}
        }
        @media (max-width: 520px){
          .ss-root{padding:1rem;}
          .ss-hero{height:160px;}
          .ss-title{font-size:1.25rem;}
        }

        @media (prefers-color-scheme: dark){
          .ss-card{background:linear-gradient(180deg,#071422,#061620);box-shadow:0 8px 30px rgba(0,0,0,0.6);}
          .ss-title{color:#e6f0ff;}
          .ss-body{color:#bcd3ea;}
          .ss-tag{background:rgba(255,255,255,0.02);border-color:rgba(255,255,255,0.04);}
        }
      `}</style>
    </main>
  );
}
