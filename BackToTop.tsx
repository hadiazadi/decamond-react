import React, { useEffect, useState } from "react";
import "./BackToTop.css";
const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {visible && (
        <button
          aria-label="بازگشت به بالا"
          onClick={handleClick}
          className="fixed right-5 bottom-6 z-50 flex items-center justify-center rounded-full shadow-lg p-2 bg-blue-600 text-white hover:bg-blue-700"
          style={{ width: 50, height: 50 , backgroundColor:"transparent",  paddingBottom:"30px"}}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="blue"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: "100%", height: "100%" }}
          >
            <path d="M12 19V6" />
            <path d="M5 12l7-7 7 7" />
          </svg>
        </button>
      )}
    </>
  );
};

export default BackToTop;
