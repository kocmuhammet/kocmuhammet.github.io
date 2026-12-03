import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import Tilt from "react-parallax-tilt";
import { useLanguage } from "../../LanguageContext";

function Home2() {
  const { lang } = useLanguage();

  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row className="align-items-center">
          <Col md={8} className="home-about-description">
            <h1 className="home2-heading">
              {lang === "tr" ? (
                <>
                  Mühendislik <span className="purple"> Yaklaşımım </span>
                </>
              ) : (
                <>
                  Engineering <span className="purple"> Approach </span>
                </>
              )}
            </h1>
            {lang === "tr" ? (
              <p className="home-about-body">
                Muğla Sıtkı Koçman Üniversitesi{" "}
                <b className="purple">Bilişim Sistemleri Mühendisliği</b>{" "}
                bölümünde eğitimime devam ediyorum. Yazılım süreçlerinde uçtan uca
                ürün geliştirme odağıyla{" "}
                <i>
                  <b className="purple">
                    C#, Python, JavaScript, Flutter, SQL ve Node.js
                  </b>
                </i>{" "}
                teknolojileriyle ölçeklenebilir sistemler inşa ediyorum.
                <br />
                <br />
                <b className="purple">CallMetric AI</b> bünyesinde tamamladığım
                Yazılım Ar-Ge stajımda backend kod inceleme, KVKK uyumlu veri
                maskeleme ve kalite güvence (QA) süreçlerinde aktif rol aldım.
                <br />
                <br />
                Karar destek optimizasyon platformları, çapraz platform mobil
                uygulamalar ve modern web mimarileri geliştirerek gerçek dünya
                problemlerine somut çözümler üretmeye odaklanıyorum.
              </p>
            ) : (
              <p className="home-about-body">
                I am a senior{" "}
                <b className="purple">Information Systems Engineering</b>{" "}
                student at Muğla Sıtkı Koçman University, building scalable,
                end-to-end software solutions with{" "}
                <i>
                  <b className="purple">
                    C#, Python, JavaScript, Flutter, SQL, and Node.js.
                  </b>
                </i>
                <br />
                <br />
                During my Software R&D internship at{" "}
                <b className="purple">CallMetric AI</b>, I contributed to C#
                backend code reviews, KVKK-compliant data masking
                (pseudonymization), and QA testing workflows.
                <br />
                <br />
                My core focus lies in decision support optimization platforms,
                cross-platform mobile apps, and modern web architectures that
                solve real-world operational challenges.
              </p>
            )}
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <svg
                viewBox="0 0 260 260"
                width="240"
                height="240"
                xmlns="http://www.w3.org/2000/svg"
                style={{
                  borderRadius: "24px",
                  background: "rgba(24, 24, 27, 0.85)",
                  border: "1px solid rgba(192, 132, 252, 0.35)",
                  boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
                  padding: "16px",
                }}
              >
                <defs>
                  <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#c084fc" />
                    <stop offset="100%" stopColor="#7e22ce" />
                  </linearGradient>
                </defs>
                <circle cx="130" cy="130" r="95" fill="none" stroke="rgba(192, 132, 252, 0.15)" strokeWidth="2" strokeDasharray="6 6" />
                <circle cx="130" cy="130" r="72" fill="rgba(126, 34, 206, 0.12)" />
                <circle cx="130" cy="98" r="26" fill="url(#purpleGrad)" />
                <path
                  d="M82 178 C82 146, 178 146, 178 178 Z"
                  fill="url(#purpleGrad)"
                  opacity="0.9"
                />
                <rect x="92" y="148" width="76" height="46" rx="6" fill="#09090B" stroke="#c084fc" strokeWidth="2.5" />
                <circle cx="130" cy="171" r="5" fill="#c084fc" />
                <text x="48" y="75" fill="#c084fc" fontFamily="monospace" fontSize="16" fontWeight="bold">&lt;/&gt;</text>
                <text x="182" y="82" fill="#a855f7" fontFamily="monospace" fontSize="15" fontWeight="bold">{"{ }"}</text>
              </svg>
            </Tilt>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Home2;