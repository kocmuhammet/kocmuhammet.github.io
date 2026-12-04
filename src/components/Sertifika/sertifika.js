import React, { useState, useEffect } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import sertifika1 from "../../Assets/Muhammet_Koc_VBT.pdf";
import { AiOutlineDownload, AiOutlineEye } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { useLanguage } from "../../LanguageContext";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function Sertifika() {
  const [width, setWidth] = useState(1200);
  const [activeCert, setActiveCert] = useState(null);
  const { lang } = useLanguage();

  const sertifikaListesi = [
    {
      id: 1,
      baslikTr: "VBT Yazılım A.Ş. Staj Tamamlama Sertifikası",
      baslikEn: "VBT Software Inc. Internship Completion Certificate",
      kurum: "VBT Yazılım A.Ş.",
      dosya: sertifika1,
    },
  ];

  const teknikEgitimler = [
    {
      kurum: "BTK Akademi",
      adTr: "İşletim Sistemlerine Giriş",
      adEn: "Introduction to Operating Systems",
    },
    {
      kurum: "BTK Akademi",
      adTr: "HTML5 ile Web Geliştirme",
      adEn: "Web Development with HTML5",
    },
    {
      kurum: "Udemy",
      adTr: "Veri Yapıları ve Algoritmalar",
      adEn: "Data Structures & Algorithms",
    },
    {
      kurum: "Udemy",
      adTr: "Geliştirerek C# Öğrenimi",
      adEn: "Applied C# Programming",
    },
    {
      kurum: "Udemy",
      adTr: "C Programlama",
      adEn: "C Programming Fundamentals",
    },
    {
      kurum: "Udemy",
      adTr: "Python ile Makine Öğrenmesi",
      adEn: "Machine Learning with Python",
    },
  ];

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      <Container fluid className="resume-section">
        <Container>
          <h1
            className="project-heading text-center"
            style={{ color: "white", marginBottom: "50px" }}
          >
            {lang === "tr" ? (
              <>
                Sahip Olduğum <strong className="purple">Sertifikalar</strong>
              </>
            ) : (
              <>
                My <strong className="purple">Certificates</strong>
              </>
            )}
          </h1>

          <Row style={{ justifyContent: "center", paddingBottom: "40px" }}>
            {sertifikaListesi.map((sertifika) => (
              <Col
                md={6}
                key={sertifika.id}
                className="mb-5 d-flex flex-column align-items-center"
              >
                <div className="certificate-glass-card">
                  <span className="project-tech-badge mb-2">
                    {sertifika.kurum}
                  </span>
                  <h4
                    style={{
                      color: "#F8FAFC",
                      marginBottom: "20px",
                      fontSize: "1.15rem",
                      textAlign: "center",
                    }}
                  >
                    {lang === "tr" ? sertifika.baslikTr : sertifika.baslikEn}
                  </h4>

                  <div
                    onClick={() => setActiveCert(sertifika)}
                    title={
                      lang === "tr"
                        ? "Büyütmek için tıklayın"
                        : "Click to enlarge"
                    }
                    style={{
                      marginBottom: "20px",
                      overflow: "hidden",
                      cursor: "zoom-in",
                      borderRadius: "8px",
                    }}
                  >
                    <Document
                      file={sertifika.dosya}
                      className="d-flex justify-content-center"
                    >
                      <Page pageNumber={1} scale={width > 786 ? 0.72 : 0.48} />
                    </Document>
                  </div>

                  <div className="d-flex justify-content-center gap-3">
                    <Button
                      variant="primary"
                      onClick={() => setActiveCert(sertifika)}
                    >
                      <AiOutlineEye />
                      &nbsp;{lang === "tr" ? "Büyüt" : "Preview"}
                    </Button>
                    <Button
                      variant="primary"
                      href={sertifika.dosya}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <AiOutlineDownload />
                      &nbsp;{lang === "tr" ? "İndir" : "Download"}
                    </Button>
                  </div>
                </div>
              </Col>
            ))}
          </Row>

          {/* Tamamlanan Teknik Eğitimler */}
          <h2
            className="project-heading text-center mt-2 mb-4"
            style={{ fontSize: "1.8rem" }}
          >
            {lang === "tr" ? (
              <>
                Tamamlanan <strong className="purple">Teknik Eğitimler</strong>
              </>
            ) : (
              <>
                Completed <strong className="purple">Technical Courses</strong>
              </>
            )}
          </h2>

          <Row className="justify-content-center pb-5">
            {teknikEgitimler.map((item, idx) => (
              <Col lg={4} md={6} xs={12} key={idx} className="mb-3">
                <div className="course-badge-card">
                  <span className="project-tech-badge">{item.kurum}</span>
                  <div className="course-badge-title">
                    {lang === "tr" ? item.adTr : item.adEn}
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </Container>

      {/* Sertifika Büyük Önizleme Modalı */}
      <Modal
        show={!!activeCert}
        onHide={() => setActiveCert(null)}
        size="lg"
        centered
        contentClassName="project-preview-modal"
      >
        <Modal.Header closeButton closeVariant="white" className="border-0 pb-2">
          <Modal.Title style={{ fontSize: "1.15rem", color: "#F8FAFC" }}>
            {activeCert &&
              (lang === "tr" ? activeCert.baslikTr : activeCert.baslikEn)}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center pt-0 pb-4">
          {activeCert && (
            <div style={{ overflowX: "auto" }}>
              <Document
                file={activeCert.dosya}
                className="d-flex justify-content-center"
              >
                <Page pageNumber={1} scale={width > 786 ? 1.15 : 0.55} />
              </Document>
            </div>
          )}
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default Sertifika;