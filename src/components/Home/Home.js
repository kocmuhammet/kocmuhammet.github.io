import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Home2 from "./Home2";
import Type from "./Type";
import {
  AiFillGithub,
  AiFillInstagram,
} from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

// Diğer sayfa bileşenleri
import About from "../About/About";
import Projects from "../Projects/Projects";
import Sertifika from "../Sertifika/sertifika";
import Resume from "../Resume/ResumeNew";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Container className="home-content">
          <Row className="align-items-center">
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading">
                Merhaba{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name">
                Ben
                <strong className="main-name"> Muhammet </strong>
              </h1>

              <div className="typewriter-text">
                <Type />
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
            </Col>
          </Row>
        </Container>
      </Container>

      {/* Kendimi Tanıtayım kısmı */}
      <Home2 />

      {/* Diğer sekmeler */}
      <div id="about-section"><About /></div>
      <div id="projects-section"><Projects /></div>
      <div id="sertifika-section"><Sertifika /></div>
      <div id="resume-section"><Resume /></div>

      <Container>
        <Row style={{ paddingTop: "50px", paddingBottom: "80px" }}>
          <Col md={12} className="home-about-social">
            <h1>Sosyal Medya Hesaplarım</h1>

            <ul className="home-about-social-links">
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