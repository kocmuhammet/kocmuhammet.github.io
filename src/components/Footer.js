import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { AiFillGithub, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";
import { useLanguage } from "../LanguageContext";

function Footer() {
  const { lang } = useLanguage();
  let year = new Date().getFullYear();

  return (
    <Container fluid className="footer">
      <Row>
        <Col md="4" className="footer-copywright">
          <h3>
            {lang === "tr"
              ? "Bu Site Muhammet KOÇ Tarafından Tasarlanmıştır"
              : "Designed & Built by Muhammet KOÇ"}
          </h3>
        </Col>
        <Col md="4" className="footer-copywright">
          <h3>
            {lang === "tr"
              ? `Tüm Haklar Saklıdır. © ${year}`
              : `All Rights Reserved. © ${year}`}
          </h3>
        </Col>
        <Col md="4" className="footer-body">
          <ul className="footer-icons">
            <li className="social-icons">
              <a
                href="https://github.com/kocmuhammet"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <AiFillGithub />
              </a>
            </li>

            <li className="social-icons">
              <a
                href="https://www.linkedin.com/in/muhammetkoc0"
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedinIn />
              </a>
            </li>

            <li className="social-icons">
              <a
                href="https://www.instagram.com/muhammet_koc_?igsh=MTY4c2JvMGJyaXE0eg=="
                style={{ color: "white" }}
                target="_blank"
                rel="noopener noreferrer"
              >
                <AiFillInstagram />
              </a>
            </li>
          </ul>
        </Col>
      </Row>
    </Container>
  );
}

export default Footer;