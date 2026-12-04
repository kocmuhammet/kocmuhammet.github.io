import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineFundProjectionScreen,
  AiFillGithub,
  AiOutlineSearch,
} from "react-icons/ai";
import { CgFileDocument } from "react-icons/cg";
import { FaLinkedinIn, FaAward } from "react-icons/fa";
import { MdLanguage } from "react-icons/md";
import { FiCopy } from "react-icons/fi";
import { useLanguage } from "../LanguageContext";

function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { lang, toggleLanguage } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const commands = [
    {
      id: "home",
      icon: <AiOutlineHome />,
      labelTr: "Ana Sayfaya Git",
      labelEn: "Go to Home",
      action: () => navigate("/"),
    },
    {
      id: "about",
      icon: <AiOutlineUser />,
      labelTr: "Hakkımda & Deneyim Zaman Çizelgesi",
      labelEn: "About & Experience Timeline",
      action: () => navigate("/about"),
    },
    {
      id: "projects",
      icon: <AiOutlineFundProjectionScreen />,
      labelTr: "Projelerimi İncele",
      labelEn: "Explore Projects",
      action: () => navigate("/project"),
    },
    {
      id: "certs",
      icon: <FaAward />,
      labelTr: "Sertifikalarım & Eğitimlerim",
      labelEn: "Certificates & Courses",
      action: () => navigate("/sertifika"),
    },
    {
      id: "resume",
      icon: <CgFileDocument />,
      labelTr: "Özgeçmişi (CV) Görüntüle / İndir",
      labelEn: "View / Download Resume (CV)",
      action: () => navigate("/resume"),
    },
    {
      id: "lang",
      icon: <MdLanguage />,
      labelTr: "Dili İngilizce Yap (Switch to EN)",
      labelEn: "Switch Language to Turkish (TR)",
      action: () => toggleLanguage(),
    },
    {
      id: "copy-linkedin",
      icon: <FiCopy />,
      labelTr: "LinkedIn Profil Linkini Kopyala",
      labelEn: "Copy LinkedIn Profile URL",
      action: () => {
        navigator.clipboard.writeText("https://www.linkedin.com/in/muhammetkoc0");
      },
    },
    {
      id: "github",
      icon: <AiFillGithub />,
      labelTr: "GitHub Profilini Aç (kocmuhammet)",
      labelEn: "Open GitHub Profile (kocmuhammet)",
      action: () => window.open("https://github.com/kocmuhammet", "_blank"),
    },
    {
      id: "linkedin",
      icon: <FaLinkedinIn />,
      labelTr: "LinkedIn Profilini Aç",
      labelEn: "Open LinkedIn Profile",
      action: () => window.open("https://www.linkedin.com/in/muhammetkoc0", "_blank"),
    },
  ];

  const filtered = commands.filter((cmd) => {
    const text = lang === "tr" ? cmd.labelTr : cmd.labelEn;
    return text.toLowerCase().includes(query.toLowerCase());
  });

  const handleSelect = (action) => {
    action();
    setIsOpen(false);
    setQuery("");
  };

  if (!isOpen) return null;

  return (
    <div className="cmd-backdrop" onClick={() => setIsOpen(false)}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-search-bar">
          <AiOutlineSearch className="cmd-search-icon" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === "tr"
                ? "Bir komut arayın veya sayfaya atlayın..."
                : "Search a command or jump to page..."
            }
          />
          <span className="cmd-esc-badge">ESC</span>
        </div>

        <div className="cmd-list">
          {filtered.length === 0 ? (
            <div className="cmd-empty">
              {lang === "tr" ? "Sonuç bulunamadı." : "No matching commands."}
            </div>
          ) : (
            filtered.map((cmd) => (
              <button
                key={cmd.id}
                className="cmd-item"
                onClick={() => handleSelect(cmd.action)}
              >
                <span className="cmd-item-icon">{cmd.icon}</span>
                <span>{lang === "tr" ? cmd.labelTr : cmd.labelEn}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;