import React from "react";
import ImageSlider from "../components/ImageSlider";
const Home: React.FC = () => {
  return (
    <div id="main" className="container">
      <ImageSlider/>
      <style>{`
        /* ====== GENERAL STYLES ====== */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem 1rem;
          color: #eaeaea;
          background: linear-gradient(180deg, #0b1320, #1a2233);
          font-family: 'Segoe UI', Arial, sans-serif;
          line-height: 1.6;
        }

        h3, h4 {
          color: #2cd4a6;
          margin-top: 1.2rem;
        }

        p {
          margin: 0.4rem 0 1rem;
          color: #d4d7dd;
        }

        .muted {
          color: rgba(255, 255, 255, 0.6);
        }

        .small {
          font-size: 0.85rem;
        }

        strong {
          color: #4aa3ff;
        }

        hr {
          border: 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          margin: 16px 0;
        }

        /* ====== HEADER SECTION ====== */
        header {
          text-align: left;
          margin-bottom: 3rem;
        }

        .badge {
          display: inline-block;
          background: #2cd4a6;
          color: #0b1320;
          padding: 0.3rem 0.7rem;
          border-radius: 4px;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 1.2rem;
          margin-top: 1rem;
        }

        .brand .logo {
          width: 70px;
          height: 70px;
          background: radial-gradient(circle at 30% 30%, #2cd4a6, #008060);
          border-radius: 50%;
        }

        .brand .h1 {
          font-size: 1.4rem;
          font-weight: 700;
          color: #fff;
        }

        .lead {
          font-size: 1rem;
          color: #bfc5d3;
        }

        .ctaRow {
          margin-top: 1rem;
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .btn {
          background: #2cd4a6;
          color: #0b1320;
          text-decoration: none;
          padding: 0.6rem 1.2rem;
          border-radius: 6px;
          font-weight: 600;
          transition: background 0.3s;
        }

        .btn:hover {
          background: #26b38f;
        }

        /* ====== CONTENT GRID ====== */
        .twocol {
          display: flex;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
          

         
        }

        .card {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          padding: 1.5rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
          text-align:center;
          
        }

        .rtl {
          direction: rtl;
          text-align: right;
        }

        ul {
          margin: 1rem 0;
          padding-left: 1.2rem;
        }

        li {
          margin-bottom: 0.4rem;
        }

        @media (max-width: 900px) {
          .twocol {
            grid-template-columns: 1fr;
          }
          header {
            text-align: center;
          }
          .brand {
            flex-direction: column;
            align-items: center;
          }
          .brand .h1 {
            font-size: 1.2rem;
          }
        }
      `}</style>

      {/* ===== HEADER ===== */}
      <header>
        <span className="badge">Decamond Petro Sazeh</span>
        <div className="brand">
          <div className="logo" aria-hidden="true"></div>
          <div>
            <div className="h1">Global Supplier for Oil, Gas, Power & Water</div>
            <p className="lead">
              Installation · Commissioning · Maintenance · Procurement &
              Consultancy — Headquartered in Tehran, Iran.
            </p>
            <div className="ctaRow">
              <a className="btn" href="3-3-products-en.html">
                Browse Products
              </a>
              <a className="btn" href="1-and-2-home-about-us-en.html">
                About Us
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ===== HOME & ABOUT US SECTION ===== */}
      <section id="home-about" className="twocol">
        {/* LEFT ARTICLE */}
        <article className="card">
          <h3>HOME</h3>
          <p>
            <strong>Decamond Petro Sazeh</strong> is a global supplier in Oil
            and Gas field, on-shore / off-shore plants, Mining, Power and Water
            Industry with full responsibility of installation, commissioning and
            maintenance. Established and headquartered in Tehran, Iran.
          </p>

          <hr />

          <h3>ABOUT US</h3>
          <h4 style={{ margin: ".2rem 0 .4rem" }}>Introduction</h4>
          <p>
            Decamond Petro Sazeh Company; with many years of experience; is
            proud to be active in several major projects including procurement
            and construction of gas and petrochemical projects, refineries,
            power plant, mining and water. This company is ready to provide
            technical and engineering services in the form of new executive
            methods such as project supply management and consultancy to the
            leading names in the Oil & Gas, Power, Water and Mining industries;
            installation, commissioning and maintenance; with the support of
            executive experience and numerous achievements and modern planning
            for the use of new technologies and establishing a new structure.
          </p>
          <p>
            We are one of the leading stockists and suppliers of complete
            services for piping and valve projects. We have been successfully
            serving both domestic and international industries of
            offshore-onshore, petrochemical, drilling, marine, and energy-power
            sectors. A highly trained and experienced team of professional
            management are the strength of Arya Dona Pars. Our sales force
            consists of techno-commercial engineers present at every stage of
            the decision-making process and wherever vendor support is required.
            Based on project needs in terms of cost and delivery, our team
            proposes substitute/alternative products that attune to project
            norms.
          </p>
          <p>
            We value clients' needs for quality products, services and
            guarantees. Our network of global associates and combined years of
            experience enhance our understanding of clients' requirements.
            Decamond Petro Sazeh strives to develop strong relationships with
            clients, vendors and associates by providing the highest levels of
            service.
          </p>

          <h4 style={{ margin: ".2rem 0 .4rem" }}>
             Mission, Vision &amp; Value
          </h4>
          <p>
            Decamond Petro Sazeh aims to consolidate and strengthen its solid
            position in the higher market segment of the oil, gas, chemical,
            petrochemical, mining, water and power generation industries. Within
            these markets, we want to be a strategic business partner and a
            ‘platinum service provider’ by distinguishing ourselves through
            quality and with our capability and flexibility to meet the needs of
            our customers. The primary objective of our service is to meet the
            market demand for technical solutions and high-quality products.
          </p>
          <p>
            The development of human capital is intimately bound to our
            commitment to provide world-class products and services to our
            clients. To attain our corporate goals, we must recruit, retain, and
            support a diverse and dynamic workforce, both local and global.
          </p>
        </article>

        {/* RIGHT SIDEBAR */}
        
      </section>
    </div>
  );
};

export default Home;
