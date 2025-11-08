import React from "react";
import styles from "./Footer.module.css";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        <div className={styles.footerRow}>

          {/* 🏢 درباره شرکت */}
          <div className={styles.footerAbout}>
            <h4 className={styles.siteName}>Decamond Petro Sazeh</h4>
            <div className={styles.footerContact}>
              <p>Tehran, Iran</p>
              <p><strong>Phone:</strong> +98 (21) 0000 0000</p>
              <p><strong>Email:</strong> info@decamond.example</p>
            </div>
          </div>

          {/* 🔗 لینک‌های سریع */}
          <div className={styles.footerLinks}>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="/" target="_blank" rel="noopener noreferrer">Home</a></li>
              <li><a href="/about us/HomeAbout-en" target="_blank" rel="noopener noreferrer">About Us</a></li>
              <li><a href="/ServicesCard" target="_blank" rel="noopener noreferrer">Services</a></li>
              <li><a href="/Quality" target="_blank" rel="noopener noreferrer">Quality</a></li>
            </ul>
          </div>

          {/* ⚙️ محصولات */}
          <div className={styles.footerLinks}>
            <h4>Products</h4>
            <ul>
              <li><a href="/products/RotatingEquipments" target="_blank" rel="noopener noreferrer">Rotating Equipments</a></li>
              <li><a href="/products/ElectricalCard" target="_blank" rel="noopener noreferrer">Electrical</a></li>
              <li><a href="/products/InstrumentationCard" target="_blank" rel="noopener noreferrer">Instrumentation</a></li>
              <li><a href="/products/FireSafetyCard" target="_blank" rel="noopener noreferrer">Fire & Safety</a></li>
            </ul>
          </div>

          {/* 🌐 زبان‌ها */}
          <div className={styles.footerLinks}>
            <h4>Languages</h4>
            <ul>
              <li><a href="/about us/HomeAbout-en">English</a></li>
              <li><a href="/about us/HomeAbout-fa">فارسی</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* 📄 کپی‌رایت */}
      <div className={styles.footerBottom}>
        <span>© {currentYear} Decamond Petro Sazeh — All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
