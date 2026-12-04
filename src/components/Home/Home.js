import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import Home2 from "./Home2";
import Type from "./Type";
import ContactForm from "../ContactForm";
import {
  AiFillGithub,
  AiFillInstagram,
  AiOutlineFundProjectionScreen,
  AiOutlineCheck,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { CgFileDocument } from "react-icons/cg";
import { FiCopy } from "react-icons/fi";
import { useLanguage } from "../../LanguageContext";

import About from "../About/About";
import Projects from "../Projects/Projects";
import Sertifika from "../Sertifika/sertifika";
import Resume from "../Resume/ResumeNew";

function Home() {
  const { lang } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyContact = () => {
    navigator.clipboard.writeText("https://www.linkedin.com/in/muhammetkoc0");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              {/* Canlı Müsaitlik Durumu Rozeti */}
              <div className="open-to-work-badge mb-3">
                <span className="pulse-green-dot"></span>
                {lang === "tr"
                  ? "Yazılım Mühendisliği & Staj Fırsatlarına Açık"
                  : "Open to Software Engineering & R&D Roles"}
              </div>

              <h1 style={{ paddingBottom: 15 }} className="heading">
                {lang === "tr" ? "Merhaba" : "Hi There"}{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                {lang === "tr" ? "Ben" : "I'm"}
                <strong className="main-name"> Muhammet </strong>
              </h1>

              <div className="typewriter-text">
                <Type />
              </div>

              {/* Hızlı Aksiyon Butonları (CTA) */}
              <div className="hero-cta-group">
                <Link to="/project" className="btn btn-primary hero-cta-btn">
                  <AiOutlineFundProjectionScreen
                    style={{ marginRight: "8px", fontSize: "1.2rem" }}
                  />
                  {lang === "tr" ? "Projelerimi İncele" : "Explore Projects"}
                </Link>
                <Link to="/resume" className="btn hero-cta-btn-outline">
                  <CgFileDocument
                    style={{ marginRight: "8px", fontSize: "1.15rem" }}
                  />
                  {lang === "tr" ? "CV'yi Görüntüle" : "View Resume"}
                </Link>
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }}>
              <div className="hero-code-card">
                <div className="hero-code-header">
                  <span className="code-dot red"></span>
                  <span className="code-dot yellow"></span>
                  <span className="code-dot green"></span>
                  <span className="code-filename">muhammet.config.js</span>
                </div>
                <pre className="hero-code-body">
                  <code>
                    <span className="code-keyword">const</span>{" "}
                    <span className="code-var">engineer</span> = {"{\n"}
                    {"  "}
                    <span className="code-key">name</span>:{" "}
                    <span className="code-str">"Muhammet Koç"</span>,{"\n"}
                    {"  "}
                    <span className="code-key">role</span>:{" "}
                    <span className="code-str">"Information Systems Eng."</span>,{"\n"}
                    {"  "}
                    <span className="code-key">university</span>:{" "}
                    <span className="code-str">"Muğla Sıtkı Koçman Üni."</span>,{"\n"}
                    {"  "}
                    <span className="code-key">stack</span>: [
                    <span className="code-str">"C#"</span>,{" "}
                    <span className="code-str">"Python"</span>,{" "}
                    <span className="code-str">"Flutter"</span>,{" "}
                    <span className="code-str">"JS"</span>],{"\n"}
                    {"  "}
                    <span className="code-key">focus</span>:{" "}
                    <span className="code-str">"Full-Stack & Optimization"</span>,{"\n"}
                    {"  "}
                    <span className="code-key">openToWork</span>:{" "}
                    <span className="code-bool">true</span>
                    {"\n};"}
                  </code>
                </pre>
              </div>

              {/* İstatistik Bandı */}
              <div className="hero-stats-bar mt-3">
                <div className="hero-stat-item">
                  <span className="hero-stat-number">8+</span>
                  <span className="hero-stat-label">
                    {lang === "tr" ? "Yazılım Projesi" : "Projects"}
                  </span>
                </div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat-item">
                  <span className="hero-stat-number">10+</span>
                  <span className="hero-stat-label">
                    {lang === "tr" ? "Teknoloji Yığını" : "Tech Stack"}
                  </span>
                </div>
                <div className="hero-stat-divider"></div>
                <div className="hero-stat-item">
                  <span className="hero-stat-number">Ar-Ge</span>
                  <span className="hero-stat-label">
                    {lang === "tr" ? "Staj Deneyimi" : "R&D Internship"}
                  </span>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </Container>

      <Home2 />

      <div id="about-section"><About /></div>
      <div id="projects-section"><Projects /></div>
      <div id="sertifika-section"><Sertifika /></div>
      <div id="resume-section"><Resume /></div>

      {/* İletişim Formu & Sosyal Medya Alanı */}
      <Container>
        <Row style={{ paddingTop: "50px", paddingBottom: "70px" }}>
          <Col md={12} className="home-about-social">
            <h1>
              {lang === "tr" ? "İletişim & Sosyal Medya" : "Connect With Me"}
            </h1>
            <p style={{ color: "#CBD5E1", fontSize: "1rem" }}>
              {lang === "tr"
                ? "İş birlikleri, yazılım projeleri ve staj/iş fırsatları için bana ulaşabilirsiniz."
                : "Feel free to reach out for collaborations, software projects, or career opportunities."}
            </p>

            {/* Tek Tıkla İletişim Linki Kopyalama */}
            <div className="mb-4 mt-3">
              <button onClick={handleCopyContact} className="contact-copy-btn">
                {copied ? (
                  <>
                    <AiOutlineCheck
                      style={{ color: "#10b981", marginRight: "8px" }}
                    />
                    {lang === "tr"
                      ? "LinkedIn Profil Bağlantısı Kopyalandı!"
                      : "LinkedIn Profile Link Copied!"}
                  </>
                ) : (
                  <>
                    <FiCopy style={{ marginRight: "8px" }} />
                    linkedin.com/in/muhammetkoc0
                  </>
                )}
              </button>
            </div>

            {/* Doğrudan Mesaj Formu */}
            <ContactForm />

            <ul className="home-about-social-links mt-4">
              <li className="social-icons">
                <a
                  href="https://github.com/kocmuhammet"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/muhammetkoc0"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>

              <li className="social-icons">
                <a
                  href="https://www.instagram.com/muhammet_koc_?igsh=MTY4c2JvMGJyaXE0eg=="
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default Home;