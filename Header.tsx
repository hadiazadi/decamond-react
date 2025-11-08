import React, { useState, useRef } from "react";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [activeSubSubmenu, setActiveSubSubmenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveSubmenu(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveSubmenu(null);
      setActiveSubSubmenu(null);
    }, 300);
  };

  const handleSubSubEnter = (name: string) => setActiveSubSubmenu(name);
  const handleSubSubLeave = () => setActiveSubSubmenu(null);

  const colors = {
    bg: "#121212",
    text: "#f5f5f5",
    link: "#ffffff",
    linkHover: "#ffd700",
    submenuBg: "#1e1e1e",
    submenuText: "#f5f5f5",
    submenuHoverBg: "#2a2a2a",
    submenuHoverColor: "#00d4ff",
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "90px",
        backgroundColor: colors.bg,
        color: colors.text,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        boxShadow: "0 2px 6px rgba(0,0,0,0.4)",
      }}
    >
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "90%",
          maxWidth: "1300px",
        }}
      >
        {/* LOGO */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "flex",
            alignItems: "center",
            fontWeight: 700,
            color: colors.link,
            fontSize: "1.3rem",
            textDecoration: "none",
          }}
        >
          <span
            style={{
              width: "40px",
              height: "40px",
              backgroundImage: 'url("/images/DPS-LOGO-ENG..jpg")',
              backgroundSize: "cover",
              marginRight: "10px",
              borderRadius: "6px",
            }}
          ></span>
          <span>Decamond Petro Sazeh</span>
        </a>

        {/* Hamburger Button */}
        <button
          onClick={toggleMenu}
          style={{
            display: "none",
            background: "none",
            border: "none",
            fontSize: "28px",
            color: colors.link,
            cursor: "pointer",
          }}
          className="hamburger-btn"
        >
          ☰
        </button>

        {/* MENU */}
        <ul
          style={{
            listStyle: "none",
            display: "flex",
            gap: "20px",
            margin: 0,
            padding: 0,
          }}
          className={`menu ${menuOpen ? "open" : ""}`}
        >
          {/* 1️⃣ Home */}
          <li>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
              }}
            >
              Home
            </a>
          </li>

          {/* 2️⃣ About Us */}
          <li
            style={{ position: "relative" }}
            onMouseEnter={() => handleMouseEnter("about")}
            onMouseLeave={handleMouseLeave}
          >
            <a
              href="#"
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
              }}
              onClick={(e) => e.preventDefault()}
            >
              About Us ▾
            </a>

            {activeSubmenu === "about" && (
              <ul style={submenuStyle(colors)}>
                {[
                  ["Introduction", "/about/introduction"],
                  ["Mission, Vision & Value", "/about/mission"],
                ].map(([label, href]) => (
                  <SubmenuItem key={label} label={label} href={href} colors={colors} />
                ))}
              </ul>
            )}
          </li>

          {/* 3️⃣ Products */}
          <li
            style={{ position: "relative" }}
            onMouseEnter={() => handleMouseEnter("products")}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" style={linkStyle(colors)} onClick={(e) => e.preventDefault()}>
              Products ▾
            </a>

            {activeSubmenu === "products" && (
              <ul style={submenuStyle(colors)}>
                {/* 3-1 Rotating Equipment (۵ زیرمنو) */}
                <li
                  style={{ position: "relative" }}
                  onMouseEnter={() => handleSubSubEnter("rotating")}
                  onMouseLeave={handleSubSubLeave}
                >
                  <a href="#" style={submenuLink(colors)}>
                    Rotating Equipment ▸
                  </a>
                  {activeSubSubmenu === "rotating" && (
                    <ul style={subSubmenuStyle(colors)}>
                      {[
                        ["Gas turbine", "/products/rotating/pumps"],
                        ["Steam Turbine", "/products/rotating/compressors"],
                        ["Pump/Compressor", "/products/rotating/generators"],
                        ["Diesel / Gas engine", "/products/rotating/turbines"],
                        ["Electro motors", "/products/rotating/engines"],
                      ].map(([label, href]) => (
                        <SubmenuItem key={label} label={label} href={href} colors={colors} />
                      ))}
                    </ul>
                  )}
                </li>

                {/* 3-2 Drilling Package (۱ زیرمنو) */}
                <li
                  style={{ position: "relative" }}
                  onMouseEnter={() => handleSubSubEnter("drilling")}
                  onMouseLeave={handleSubSubLeave}
                >
                  <a href="#" style={submenuLink(colors)} >
                    Drilling Package ▸
                  </a>
                  {activeSubSubmenu === "drilling" && (
                    <ul style={subSubmenuStyle(colors)}>
                      <SubmenuItem
                        label="Mud Pumps"
                        href="/products/drilling/mud-pumps"
                        colors={colors}
                      />
                    </ul>
                  )}
                </li>

                {/* 3-3 Piping Material (۵ زیرمنو) */}
                <li
                  style={{ position: "relative" }}
                  onMouseEnter={() => handleSubSubEnter("piping")}
                  onMouseLeave={handleSubSubLeave}
                >
                  <a href="#" style={submenuLink(colors)}>
                    Piping Material ▸
                  </a>
                  {activeSubSubmenu === "piping" && (
                    <ul style={subSubmenuStyle(colors)}>
                      {[
                        ["Pipes", "/products/piping/pipes"],
                        ["Fittings", "/products/piping/fittings"],
                        ["Valves", "/products/piping/valves"],
                        ["Flanges", "/products/piping/flanges"],
                        ["Gaskets", "/products/piping/gaskets"],
                      ].map(([label, href]) => (
                        <SubmenuItem key={label} label={label} href={href} colors={colors} />
                      ))}
                    </ul>
                  )}
                </li>

                {[
                  ["Plate / Sheet", "/products/plate-sheet"],
                  ["Structural Steel", "/products/structural-steel"],
                  ["Electrical", "/products/electrical"],
                  ["Instrument", "/products/instrument"],
                  ["Fire & Safety", "/products/fire-safety"],
                ].map(([label, href]) => (
                  <SubmenuItem key={label} label={label} href={href} colors={colors} />
                ))}
              </ul>
            )}
          </li>

          {/* 4️⃣ Installation */}
          <li
            style={{ position: "relative" }}
            onMouseEnter={() => handleMouseEnter("installation")}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" style={linkStyle(colors)} onClick={(e) => e.preventDefault()}>
              Installation ▾
            </a>

            {activeSubmenu === "installation" && (
              <ul style={submenuStyle(colors)}>
                {/* 4-1 Site Preparation */}
                <li
                  style={{ position: "relative" }}
                  onMouseEnter={() => handleSubSubEnter("site")}
                  onMouseLeave={handleSubSubLeave}
                >
                  <a href="#" style={submenuLink(colors)}>
                    Mechanical ▸
                  </a>
                  {activeSubSubmenu === "site" && (
                    <ul style={subSubmenuStyle(colors)}>
                      {[
                        ["Fixed Equipments", "/installation/site/civil"],
                        ["Rotary Equipments ", "/installation/site/mechanical"],
                        ["Tankage", "/installation/site/electrical"],
                      ].map(([label, href]) => (
                        <SubmenuItem key={label} label={label} href={href} colors={colors} />
                      ))}
                    </ul>
                  )}
                </li>

                {/* 4-2 System Configuration */}
                <li
                  style={{ position: "relative" }}
                  onMouseEnter={() => handleSubSubEnter("system")}
                  onMouseLeave={handleSubSubLeave}
                >
                  <a href="#" style={submenuLink(colors)}>
                    Piping ▸
                  </a>
                  {activeSubSubmenu === "system" && (
                    <ul style={subSubmenuStyle(colors)}>
                      {[
                        ["Piping Network", "/installation/system/hardware"],
                        ["Insulation", "/installation/system/software"],
                      ].map(([label, href]) => (
                        <SubmenuItem key={label} label={label} href={href} colors={colors} />
                      ))}
                    </ul>
                  )}
                </li>

                {/* 4-3 Final Testing */}
                <SubmenuItem
                  label="Electrical"
                  href="/installation/final-testing"
                  colors={colors}
                />
              </ul>
            )}
          </li>

          {/* 5️⃣ Services */}
          <li>
            <a href="/services" target="_blank" rel="noopener noreferrer" style={linkStyle(colors)}>
              Services
            </a>
          </li>

          {/* 6️⃣ Quality */}
          <li
            style={{ position: "relative" }}
            onMouseEnter={() => handleMouseEnter("quality")}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" style={linkStyle(colors)} onClick={(e) => e.preventDefault()}>
              Quality ▾
            </a>
            {activeSubmenu === "quality" && (
              <ul style={submenuStyle(colors)}>
                {[
                  ["Quality Policy", "/quality/policy"],
                  ["Quality Assurance", "/quality/assurance"],
                  ["Quality Control", "/quality/control"],
                ].map(([label, href]) => (
                  <SubmenuItem key={label} label={label} href={href} colors={colors} />
                ))}
              </ul>
            )}
          </li>

          {/* 7️⃣ Contact Us */}
          <li>
            <a
              href="/contact"
              target="_blank"
              rel="noopener noreferrer"
              style={linkStyle(colors)}
            >
              Contact Us
            </a>
          </li>
        </ul>
      </nav>

      {/* Mobile Style */}
      <style>{`
        @media (max-width: 768px) {
          .hamburger-btn {
            display: block !important;
          }
          .menu {
            position: absolute;
            top: 90px;
            left: 0;
            background: ${colors.bg};
            flex-direction: column;
            width: 100%;
            display: none;
            padding: 15px 0;
          }
          .menu.open {
            display: flex;
          }
        }
      `}</style>
    </header>
  );
};

// 🔹 Helper Components & Styles
const submenuStyle = (colors: any) => ({
  position: "absolute" as const,
  top: "100%",
  left: 0,
  backgroundColor: colors.submenuBg,
  listStyle: "none",
  minWidth: "220px",
  display: "flex",
  flexDirection: "column" as const,
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  borderRadius: "8px",
  padding: 0,
});

const subSubmenuStyle = (colors: any) => ({
  position: "absolute" as const,
  top: 0,
  left: "100%",
  backgroundColor: colors.submenuBg,
  listStyle: "none",
  minWidth: "200px",
  display: "flex",
  flexDirection: "column" as const,
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
  borderRadius: "8px",
  padding: 0,
});

const linkStyle = (colors: any) => ({
  color: colors.link,
  textDecoration: "none",
  fontWeight: 500,
});

const submenuLink = (colors: any) => ({
  color: colors.submenuText,
  padding: "10px 15px",
  display: "block",
  textDecoration: "none",
});

const SubmenuItem = ({
  label,
  href,
  colors,
}: {
  label: string;
  href: string;
  colors: any;
}) => (
  <li>
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={submenuLink(colors)}
      onMouseOver={(e) => {
        e.currentTarget.style.backgroundColor = colors.submenuHoverBg;
        e.currentTarget.style.color = colors.submenuHoverColor;
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.backgroundColor = "transparent";
        e.currentTarget.style.color = colors.submenuText;
      }}
    >
      {label}
    </a>
  </li>
);

export default Header;
