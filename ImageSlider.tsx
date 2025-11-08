import React, { useState, useEffect } from "react";
import "./ImageSlider.css";

const ImageSlider: React.FC = () => {
  // مسیر تصاویر داخل public
  const images = [
    "/images/iStock_000020704526_Full.jpg",
    "/images/3-1-4.jpg",
    "/images/3-3-4-03.jpg",
    "/images/4-1-2-01.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // تغییر خودکار هر چند ثانیه یک‌بار
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 6000);
    return () => clearInterval(interval);
  }, [images.length]);

  // رفتن به اسلاید قبلی و بعدی
  const goToPrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="slider-container">
      <button className="arrow left" onClick={goToPrev}>
        ❮
      </button>

      <div className="slider">
        <img
          src={images[currentIndex]}
          alt={`slide-${currentIndex}`}
          className="slide-image"
        />
      </div>

      <button className="arrow right" onClick={goToNext}>
        ❯
      </button>

      <div className="dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={`dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
