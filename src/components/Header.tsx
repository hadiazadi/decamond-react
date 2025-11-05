// src/components/Header.tsx
import React, { useState, useRef, useEffect } from "react";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleMouseEnter = (name: string) => {
    if (window.innerWidth > 768) {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setActiveSubmenu(name);
    }
  };

  const handleMouseLeave = () => {
    if (window.innerWidth > 768) {
      timeoutRef.current = setTimeout(() => setActiveSubmenu(null), 250);
    }
  };

  const handleSubmenuClick = (name: string) => {
    if (window.innerWidth <= 768) {
      setActiveSubmenu(activeSubmenu === name ? null : name);
    }
  };

  const closeMenuOnClick = () => {
    if (window.innerWidth <= 768) {
      setMenuOpen(false);
      setActiveSubmenu(null);
    }
  };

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

        {/* دکمه همبرگر */}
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
          className={`hamburger-btn ${menuOpen ? "active" : ""}`}
        >
          ☰
        </button>

        {/* منو */}
        <ul
          className={`menu ${menuOpen ? "open" : ""}`}
          style={{
            listStyle: "none",
            display: "flex",
            gap: "25px",
            margin: 0,
            padding: 0,
            alignItems: "center",
            transition: "all 0.3s ease",
          }}
        >
          <li>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenuOnClick}
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.color = colors.linkHover)
              }
              onMouseOut={(e) => (e.currentTarget.style.color = colors.link)}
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
              onClick={(e) => {
                e.preventDefault();
                handleSubmenuClick("products");
              }}
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              Products ▾
            </a>

            {activeSubmenu === "products" && (
              <ul
                style={{
                  position: window.innerWidth > 768 ? "absolute" : "relative",
                  top: window.innerWidth > 768 ? "100%" : "0",
                  left: 0,
                  backgroundColor: colors.submenuBg,
                  color: colors.submenuText,
                  listStyle: "none",
                  minWidth: "200px",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "8px",
                  marginTop: "8px",
                  padding: 0,
                  overflow: "hidden",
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
                      onClick={closeMenuOnClick}
                      style={{
                        color: colors.submenuText,
                        padding: "10px 15px",
                        display: "block",
                        textDecoration: "none",
                        transition: "all 0.2s ease",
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
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenuOnClick}
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.color = colors.linkHover)
              }
              onMouseOut={(e) => (e.currentTarget.style.color = colors.link)}
            >
              Services
            </a>
          </li>

          <li>
            <a
              href="/Quality"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenuOnClick}
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.color = colors.linkHover)
              }
              onMouseOut={(e) => (e.currentTarget.style.color = colors.link)}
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
              onClick={(e) => {
                e.preventDefault();
                handleSubmenuClick("about");
              }}
              style={{
                color: colors.link,
                textDecoration: "none",
                fontWeight: 500,
                cursor: "pointer",
              }}
            >
              About Us ▾
            </a>

            {activeSubmenu === "about" && (
              <ul
                style={{
                  position: window.innerWidth > 768 ? "absolute" : "relative",
                  top: window.innerWidth > 768 ? "100%" : "0",
                  left: 0,
                  backgroundColor: colors.submenuBg,
                  listStyle: "none",
                  minWidth: "200px",
                  display: "flex",
                  flexDirection: "column",
                  borderRadius: "8px",
                  marginTop: "8px",
                  padding: 0,
                  overflow: "hidden",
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
                      onClick={closeMenuOnClick}
                      style={{
                        color: colors.submenuText,
                        padding: "10px 15px",
                        display: "block",
                        textDecoration: "none",
                        transition: "all 0.2s ease",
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

      {/* 📱 استایل واکنش‌گرا */}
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
            overflow: hidden;
            max-height: 0;
            opacity: 0;
            transition: all 0.4s ease;
          }

          .menu.open {
            max-height: 500px;
            opacity: 1;
          }

          .menu li {
            text-align: center;
            padding: 10px 0;
          }

          .menu li a {
            font-size: 1rem;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
