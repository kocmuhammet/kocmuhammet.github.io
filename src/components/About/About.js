import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Github from "./Github";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import Toolstack from "./Toolstack";
import Timeline from "./Timeline";
import { useLanguage } from "../../LanguageContext";

function About() {
  const { lang } = useLanguage();

  return (
    <Container fluid className="about-section">
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={8}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "30px",
            }}
          >
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              <strong className="purple">
                {lang === "tr" ? "Hakkımda" : "About Me"}
              </strong>
            </h1>
            <Aboutcard />
          </Col>
        </Row>

        {/* Deneyim ve Eğitim Zaman Çizelgesi */}
        <Timeline />

        <h1 className="project-heading">
          {lang === "tr" ? (
            <>
              Profesyonel <strong className="purple">Beceri Seti</strong>
            </>
          ) : (
            <>
              Professional <strong className="purple">Skillset</strong>
            </>
          )}
        </h1>

        <Techstack />

        <h1 className="project-heading">
          {lang === "tr" ? (
            <>
              <strong className="purple">Kullandığım</strong> Araçlar
            </>
          ) : (
            <>
              <strong className="purple">Tools</strong> I Use
            </>
          )}
        </h1>
        <Toolstack />

        <Github />
      </Container>
    </Container>
  );
}

export default About;