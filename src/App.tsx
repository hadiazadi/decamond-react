// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";

import RotatingEquipments from "./components/products/RotatingEquipments";

import "./App.css";

const AppContent: React.FC = () => {
  const location = useLocation();
  const showSlider = location.pathname === "/";

  return (
    <>
      {/* ✅ هدر همیشه ثابت */}
      <Header />

      {/* ✅ فقط در صفحه Home اسلایدر نمایش داده می‌شود */}
      {showSlider && (
        <div className="home-slider-container">
          <h2>اینجا اسلایدر قرار می‌گیرد</h2>
          {/* <ImageSlider /> */}
        </div>
      )}

      {/* ✅ محتوای صفحات */}
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
         
          <Route path="/products/RotatingEquipments" element={<RotatingEquipments />} />
          
        </Routes>
        <Footer/>
      </main>
      
    </>
  );
};

const App: React.FC = () => <AppContent />;


export default App;
