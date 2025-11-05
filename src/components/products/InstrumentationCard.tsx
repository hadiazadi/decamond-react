import React from "react";

const InstrumentationCard: React.FC = () => {
  return (
    <main className="inst-root" aria-label="Instrumentation Page">
      <article className="inst-card">
        <div className="inst-hero-wrap">
          <img src="/images/3-7.jpg" alt="Instrumentation hero" className="inst-hero" />
        </div>

        <div className="inst-content">
          <h1 className="inst-title">Instrumentation</h1>
          <div className="inst-meta">Source file: Instrumentation.docx</div>

          <p>
            Decamond Petro Sazeh supplies a wide range of instrumentation products and accessories 
            from well-known manufacturers that meet the ordered requirements to be used in 
            oil and gas industry and subsea applications. Our products overview is as follows:
          </p>

          <ul className="inst-list">
            <li>Distributed control system (ESD/FGS)</li>
            <li>Temperature transmitter</li>
            <li>PLC (Programmable Logic Controller)</li>
            <li>Temperature sensor (thermocouple)</li>
            <li>Fire &amp; Gas detection system</li>
            <li>Pressure &amp; differential pressure transmitter</li>
            <li>Flow meter</li>
            <li>Level meter</li>
            <li>Gas analyzer</li>
            <li>Instrument control system</li>
          </ul>

          <p>Decamond Petro Sazeh global partners in this field are as follows:</p>

          <footer className="inst-footer">
            <button
              className="inst-btn"
              onClick={() => alert("Request sent for Instrumentation products.")}
            >
              Request Quote
            </button>
            <a
              href="#"
              className="inst-link"
              onClick={(e) => {
                e.preventDefault();
                alert("Download: Instrumentation.docx");
              }}
            >
              Download Spec
            </a>
          </footer>
        </div>
      </article>

      {/* ✅ استایل هماهنگ با صفحه Home */}
      <style>{`
        .inst-root {
          display: flex;
          justify-content: center;
          background: linear-gradient(180deg, #0b1320, #1a2233);
          padding: 3rem 1rem;
          min-height: 100vh;
          font-family: Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
          color: #fff;
        }

        .inst-card {
          margin-top: 100px;
          max-width: 1100px;
          width: 100%;
          background: #000;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(11, 19, 32, 0.08);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .inst-hero-wrap {
          width: 100%;
          overflow: hidden;
          background: linear-gradient(90deg, rgba(76, 110, 245, 0.08), rgba(44, 212, 166, 0.05));
        }

        .inst-hero {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
        }

        .inst-content {
          padding: 2.5rem 2rem;
          line-height: 1.7;
        }

        .inst-title {
          font-size: 2rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.5rem;
          letter-spacing: -0.3px;
        }

        .inst-meta {
          font-size: 0.95rem;
          color: #fff;
          margin-bottom: 1.5rem;
        }

        .inst-list {
          list-style: disc;
          padding-left: 1.5rem;
          margin: 1rem 0 1.5rem 0;
          color: #fff;
        }

        .inst-list li {
          margin-bottom: 0.5rem;
        }

        .inst-footer {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .inst-btn {
          background: linear-gradient(90deg, #4aa3ff, #2cd4a6);
          border: none;
          color: #fff;
          font-weight: 600;
          padding: 10px 18px;
          border-radius: 10px;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(44, 212, 166, 0.15);
          transition: transform 0.2s ease;
        }

        .inst-btn:hover {
          transform: translateY(-3px);
        }

        .inst-link {
          font-size: 0.95rem;
          color: #fff;
          text-decoration: underline;
          cursor: pointer;
        }

        /* 📱 حالت ریسپانسیو */
        @media (max-width: 768px) {
          .inst-card {
            margin-top: 70px;
          }
          .inst-content {
            padding: 1.5rem;
          }
          .inst-title {
            font-size: 1.5rem;
          }
        }

        /* 🌙 حالت تاریک (Dark Mode) */
        @media (prefers-color-scheme: dark) {
          .inst-root {
            background: linear-gradient(180deg, #0b1320 0%, #0f1c32 100%);
            color: #eaf0ff;
          }
          .inst-card {
            background: #0f1c2d;
            box-shadow: 0 10px 30px rgba(28, 236, 236, 0.6);
          }
          .inst-title {
            color: #eaf0ff;
          }
          .inst-meta {
            color: #fff;
          }
          .inst-list {
            color: #c7d6e9;
          }
          .inst-btn {
            background: linear-gradient(90deg, #fff, #fff);
          }
          .inst-link {
            color: #fff;
          }
        }
      `}</style>
    </main>
  );
};

export default InstrumentationCard;
