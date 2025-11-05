import React, { JSX } from "react";

interface PlateSheetCardProps {
  imageSrc?: string;
  title?: string;
  sourceFile?: string;
}

export default function PlateSheetCard({
  imageSrc = "/images/4.jpg",
  title = "3-4-Plate and Sheet",
  sourceFile = "3-4-Plate and Sheet.docx",
}: PlateSheetCardProps): JSX.Element {
  const plateTypes = [
    "A36", "A131", "A283", "A529", "A573", "A283", "A285", "A572", "A656", "A633", "A709", "A841", "A572", "A514", "A515", "A516", "A517", "A588", "A537", "A387",
  ];

  const steelGrades = [
    "S185", "S235", "S275", "S355", "S400", "S420", "S460", "S500", "P235", "P275", "P355", "P460",
    "304/304L", "316/316L", "321/321H", "304H", "309/309S", "310/310S", "347/347H",
  ];

  const manufacturers = [
    "ArcelorMittal", "Nippon Steel", "Tata Steel", "SSAB", "POSCO", "ThyssenKrupp",
  ];

  return (
    <main className="pss-root" aria-label="Plate and Sheet product card">
      <article className="pss-card">
        <figure className="pss-hero" aria-hidden={false}>
          <img src={imageSrc} alt="plate and sheet hero" className="pss-hero-img" />
        </figure>

        <div className="pss-content">
          <header className="pss-header">
            <h1 className="pss-title">{title}</h1>
            <div className="pss-meta">Source file: <span className="pss-meta-file">{sourceFile}</span></div>
          </header>

          <section className="pss-body">
            <p>
              Decamond Petro Sazeh supplies a wide range of plates and sheets across many materials — high nickel alloys, special steels, alloy
              steels, carbon steel and stainless steel. Our products are widely used in oil &amp; gas industries. We are backed by experienced
              technical personnel with deep domain knowledge, ensuring superior product quality.
            </p>

            <p>
              Our entire range conforms to high international industrial standards and is available in multiple grades to meet client
              requirements. Below are representative types and grades.
            </p>

            <h2 className="pss-subtitle">Plate / Sheet Types</h2>

            <ul className="pss-tags" aria-hidden={false}>
              {plateTypes.map((p) => (
                <li key={p} className="pss-tag" tabIndex={0} role="listitem">
                  {p}
                </li>
              ))}
            </ul>

            <h2 className="pss-subtitle">Common Steel Grades</h2>
            <ul className="pss-list">
              {steelGrades.map((g) => (
                <li key={g} className="pss-grade">{g}</li>
              ))}
            </ul>

            <h2 className="pss-subtitle">Key Manufacturer Partners</h2>
            <p className="pss-manufs">
              Some of the world-famous manufacturers that Decamond Petro Sazeh cooperates with include:
            </p>
            <div className="pss-manuf-grid">
              {manufacturers.map((m) => (
                <div key={m} className="pss-manuf">{m}</div>
              ))}
            </div>

            <footer className="pss-footer">
              <button className="pss-cta" onClick={() => alert("Request sent: Inquiry about plates and sheets.")}>Request Quote</button>
              <a className="pss-link" href="#download" onClick={(e) => { e.preventDefault(); alert('Pretend download: ' + sourceFile); }}>Download spec</a>
            </footer>
          </section>
        </div>
      </article>

      {/* Scoped styles inside same file */}
      <style>{`
        /* Scoped class prefix: pss- (PlateSheetCard) */
        .pss-root{display:flex;justify-content:center;padding:2rem;font-family:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial;}
        .pss-card{width:100%;max-width:1100px;background:linear-gradient(180deg, #ffffff 0%, #fbfdff 100%);border-radius:14px;box-shadow:0 8px 30px rgba(12,20,30,0.08);overflow:hidden;display:grid;grid-template-columns:420px 1fr;gap:1px}

        .pss-hero{margin:0;background:linear-gradient(90deg, rgba(74,163,255,0.06), rgba(44,212,166,0.04));display:flex;align-items:center;justify-content:center;padding:0}
        .pss-hero-img{width:100%;height:100%;object-fit:cover;display:block}

        .pss-content{padding:28px 30px;display:flex;flex-direction:column;gap:18px}
        .pss-header{display:flex;flex-direction:column;gap:6px}
        .pss-title{font-size:1.6rem;margin:0;color:#091423;letter-spacing:-0.2px}
        .pss-meta{font-size:0.9rem;color:#6b7787}
        .pss-meta-file{font-weight:600;color:#1f4a7a}

        .pss-body{color:#273142;line-height:1.6;display:flex;flex-direction:column;gap:12px}
        .pss-subtitle{font-size:1rem;margin:8px 0 4px 0;color:#0b2b44}

        .pss-tags{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 0 0;padding:0;list-style:none}
        .pss-tag{background:#f1f6fb;border:1px solid rgba(15,54,93,0.06);padding:6px 10px;border-radius:999px;font-size:0.85rem;cursor:default;box-shadow:0 1px 0 rgba(255,255,255,0.4) inset;transition:transform .14s ease,box-shadow .14s ease}
        .pss-tag:focus{outline:2px solid #4aa3ff;transform:translateY(-2px)}

        .pss-list{display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:6px 0 0 0;list-style:none}
        .pss-grade{background:transparent;padding:6px 8px;border-radius:6px;border:1px dashed rgba(16,63,97,0.06);font-size:0.9rem}

        .pss-manuf-grid{display:grid;grid-template-columns:repeat(3, minmax(0,1fr));gap:10px;margin-top:6px}
        .pss-manuf{background:linear-gradient(180deg,#fff,#fbfdff);padding:10px;border-radius:10px;border:1px solid rgba(12,20,30,0.04);font-weight:600;text-align:center;box-shadow:0 4px 18px rgba(8,20,40,0.04)}

        .pss-footer{display:flex;gap:12px;align-items:center;margin-top:10px}
        .pss-cta{background:linear-gradient(90deg,#2cd4a6,#4aa3ff);border:none;padding:10px 16px;border-radius:10px;color:white;font-weight:700;cursor:pointer;box-shadow:0 8px 20px rgba(74,163,255,0.12);transition:transform .16s ease}
        .pss-cta:hover{transform:translateY(-3px)}
        .pss-link{font-size:0.95rem;color:#1f4a7a;text-decoration:underline;cursor:pointer}

        /* Responsive */
        @media (max-width: 980px){
          .pss-card{grid-template-columns:1fr;}
          .pss-hero{height:220px}
          .pss-manuf-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
        }

        @media (max-width: 520px){
          .pss-root{padding:1rem}
          .pss-hero{height:160px}
          .pss-title{font-size:1.25rem}
          .pss-manuf-grid{grid-template-columns:repeat(1,minmax(0,1fr))}
        }

        /* Dark-mode aware fallback (works if user prefers dark mode) */
        @media (prefers-color-scheme: dark){
          .pss-root{background:transparent}
          .pss-card{background:linear-gradient(180deg,#071422,#061620);box-shadow:0 8px 30px rgba(0,0,0,0.6)}
          .pss-title{color:#e6f0ff}
          .pss-body{color:#bcd3ea}
          .pss-tag{background:rgba(255,255,255,0.02);border-color:rgba(255,255,255,0.04)}
        }
      `}</style>
    </main>
  );
}
