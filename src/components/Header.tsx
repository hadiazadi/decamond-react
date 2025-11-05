// src/components/Header.tsx
import React, { useState, useRef } from "react";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleMouseEnter = (name: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveSubmenu(name);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveSubmenu(null), 250);
  };

  // 🎨 تم تیره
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
        {/* لوگو */}
        <a
          href="/"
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

        {/* منوی موبایل */}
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

        {/* منو */}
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
          <li>
            <a
              href="/"
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.color = colors.linkHover)
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.color = colors.link)
              }
            >
              Home
            </a>
          </li>

          {/* Products */}
          <li
            style={{ position: "relative" }}
            onMouseEnter={() => handleMouseEnter("products")}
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
              Products ▾
            </a>

            {activeSubmenu === "products" && (
              <ul
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  backgroundColor: colors.submenuBg,
                  color: colors.submenuText,
                  listStyle: "none",
                  minWidth: "200px",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                  borderRadius: "8px",
                  padding: 0,
                }}
              >
                {[
                  ["Rotating Equipments", "/products/RotatingEquipments"],
                  ["Plate & Sheet", "/products/PlateSheetCard"],
                  ["Structural Steel", "/products/StructuralSteelCard"],
                  ["Electrical", "/products/ElectricalCard"],
                  ["Instrumentation", "/products/InstrumentationCard"],
                  ["Fire & Safety", "/products/FireSafetyCard"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: colors.submenuText,
                        padding: "10px 15px",
                        display: "block",
                        textDecoration: "none",
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor =
                          colors.submenuHoverBg;
                        e.currentTarget.style.color =
                          colors.submenuHoverColor;
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = colors.submenuText;
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>

          <li>
            <a
              href="/ServicesCard"
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.color = colors.linkHover)
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.color = colors.link)
              }
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="/Quality"
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.color = colors.linkHover)
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.color = colors.link)
              }
            >
              Quality
            </a>
          </li>

          {/* About */}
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
              <ul
                style={{
                  position: "absolute",
                  top: "100%",
                  left: 0,
                  backgroundColor: colors.submenuBg,
                  color: colors.submenuText,
                  listStyle: "none",
                  minWidth: "200px",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                  borderRadius: "8px",
                  padding: 0,
                }}
              >
                {[
                  ["About (EN)", "/about us/HomeAbout-en"],
                  ["درباره ما (FA)", "/about us/HomeAbout-fa"],
                ].map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: colors.submenuText,
                        padding: "10px 15px",
                        display: "block",
                        textDecoration: "none",
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor =
                          colors.submenuHoverBg;
                        e.currentTarget.style.color =
                          colors.submenuHoverColor;
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor = "transparent";
                        e.currentTarget.style.color = colors.submenuText;
                      }}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      </nav>

      {/* 🎯 استایل مخصوص موبایل */}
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

export default Header;
