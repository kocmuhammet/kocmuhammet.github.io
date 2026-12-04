import React, { useState, useEffect } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollEnhancements() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress =
        totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setShowTopBtn(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Üst Mor Neon Okuma İlerleme Çubuğu */}
      <div className="scroll-progress-track">
        <div
          className="scroll-progress-bar"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Sol Alt "Yukarı Çık" Butonu (Sağ alttaki AI Asistanla çakışmaz) */}
      {showTopBtn && (
        <button
          className="back-to-top-btn"
          onClick={scrollToTop}
          title="Yukarı Çık"
          aria-label="Yukarı Çık"
        >
          <FaArrowUp />
        </button>
      )}
    </>
  );
}

export default ScrollEnhancements;