// src/components/Header.tsx
import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import styles from "./Header.module.css";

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

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        {/* لوگو */}
        <a href="/" className={styles.navBrand} target="_blank" rel="noopener noreferrer">
          <span className={styles.brandLogo}></span>
          <span className={styles.brandName}>Decamond Petro Sazeh</span>
        </a>

        {/* منوی موبایل */}
        <button className={styles.hamburger} onClick={toggleMenu}>
          ☰
        </button>

        {/* منو */}
        <ul className={`${styles.menu} ${menuOpen ? styles.open : ""}`}>
          <li><a href="/" target="_blank" rel="noopener noreferrer">Home</a></li>

          {/* Products */}
          <li
            className={styles.hasSubmenu}
            onMouseEnter={() => handleMouseEnter("products")}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" onClick={(e) => e.preventDefault()}>Products ▾</a>
            <ul className={`${styles.submenu} ${activeSubmenu === "products" ? styles.show : ""}`}>
              <li><a href="/products/RotatingEquipments" target="_blank" rel="noopener noreferrer">Rotating Equipments</a></li>
              <li><a href="/products/PlateSheet" target="_blank" rel="noopener noreferrer">Plate & Sheet</a></li>
              <li><a href="/products/StructuralSteel" target="_blank" rel="noopener noreferrer">Structural Steel</a></li>
              <li><a href="/products/Electrical" target="_blank" rel="noopener noreferrer">Electrical</a></li>
              <li><a href="/products/Instrumentation" target="_blank" rel="noopener noreferrer">Instrumentation</a></li>
              <li><a href="/products/FireSafety" target="_blank" rel="noopener noreferrer">Fire & Safety</a></li>
            </ul>
          </li>

          <li><a href="/services" target="_blank" rel="noopener noreferrer">Services</a></li>
          <li><a href="/quality" target="_blank" rel="noopener noreferrer">Quality</a></li>

          {/* About */}
          <li
            className={styles.hasSubmenu}
            onMouseEnter={() => handleMouseEnter("about")}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" onClick={(e) => e.preventDefault()}>About Us ▾</a>
            <ul className={`${styles.submenu} ${activeSubmenu === "about" ? styles.show : ""}`}>
              <li><a href="/about/en" target="_blank" rel="noopener noreferrer">About (EN)</a></li>
              <li><a href="/about/fa" target="_blank" rel="noopener noreferrer">درباره ما (FA)</a></li>
            </ul>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
