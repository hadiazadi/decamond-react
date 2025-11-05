// src/App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation ,  } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";

import RotatingEquipments from "./components/products/RotatingEquipments";
import ElectricalCard from "./components/products/ElectricalCard";
import FireSafetyCard from "./components/products/FireSafetyCard";
import InstrumentationCard from "./components/products/InstrumentationCard";
import StructuralSteelCard from "./components/products/StructuralSteelCard";
import PlateSheetCard from "./components/products/PlateSheetCard";
import HomeAbout from "./components/HomeAbout-en";
import HomeAboutfa from "./components/HomeAbout-fa";
import Quality from "./components/Quality";
import ServicesCard from "./components/ServicesCard";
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

          <Route path="/products/RotatingEquipments" element={<RotatingEquipments />} />
          <Route path="/products/PlateSheetCard" element={<PlateSheetCard/>} />
          <Route path="/products/StructuralSteelCard" element={<StructuralSteelCard/>} />
          <Route path="/products/ElectricalCard" element={<ElectricalCard/>} />
          <Route path="/products/InstrumentationCard" element={<InstrumentationCard/>} />
          <Route path="/products/FireSafetyCard" element={<FireSafetyCard/>} />

          <Route path="/ServicesCard" element={<ServicesCard />} />
          <Route path="/Quality" element={<Quality />} />

          <Route path="/about us/HomeAbout-en" element={<HomeAbout />} />
          <Route path="/about us/HomeAbout-fa" element={<HomeAboutfa />} />





        </Routes>
        <Footer/>
      </main>
      
    </>
  );
};

const App: React.FC = () => <AppContent />;


export default App;
