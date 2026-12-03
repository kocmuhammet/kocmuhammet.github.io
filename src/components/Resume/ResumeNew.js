import React, { useState, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import pdf from "../../Assets/001_Muhammet_Koç_CV.pdf";
import { AiOutlineDownload, AiOutlineEye } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { useLanguage } from "../../LanguageContext";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [width, setWidth] = useState(1200);
  const [showPreview, setShowPreview] = useState(false);
  const { lang } = useLanguage();

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div>
      <Container fluid className="resume-section">
        {/* Sayfa Başlığı */}
        <h1
          className="project-heading text-center"
          style={{ color: "white", marginBottom: "30px" }}
        >
          {lang === "tr" ? (
            <>
              Özgeçmişim <strong className="purple">(CV)</strong>
            </>
          ) : (
            <>
              My <strong className="purple">Resume</strong>
            </>
          )}
        </h1>

        {/* Üstteki Büyüt & İndir Butonları */}
        <Row style={{ justifyContent: "center", position: "relative", gap: "12px" }}>
          <Button
            variant="primary"
            onClick={() => setShowPreview(true)}
            style={{ maxWidth: "200px" }}
          >
            <AiOutlineEye />
            &nbsp;{lang === "tr" ? "Büyüt" : "Preview"}
          </Button>
          <Button
            variant="primary"
            href={pdf}
            target="_blank"
            rel="noreferrer"
            style={{ maxWidth: "200px" }}
          >
            <AiOutlineDownload />
            &nbsp;{lang === "tr" ? "CV İndir" : "Download CV"}
          </Button>
        </Row>

        {/* Ekranda PDF'in görünmesini sağlayan alan (Tıklanınca büyür) */}
        <Row className="resume">
          <div
            onClick={() => setShowPreview(true)}
            title={
              lang === "tr"
                ? "CV'yi büyütmek için tıklayın"
                : "Click to enlarge resume"
            }
            style={{
              cursor: "zoom-in",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Document file={pdf} className="d-flex justify-content-center">
              <Page pageNumber={1} scale={width > 786 ? 1.5 : 0.6} />
            </Document>
          </div>
        </Row>

        {/* Alttaki Büyüt & İndir Butonları */}
        <Row style={{ justifyContent: "center", position: "relative", gap: "12px" }}>
          <Button
            variant="primary"
            onClick={() => setShowPreview(true)}
            style={{ maxWidth: "200px" }}
          >
            <AiOutlineEye />
            &nbsp;{lang === "tr" ? "Büyüt" : "Preview"}
          </Button>
          <Button
            variant="primary"
            href={pdf}
            target="_blank"
            rel="noreferrer"
            style={{ maxWidth: "200px" }}
          >
            <AiOutlineDownload />
            &nbsp;{lang === "tr" ? "CV İndir" : "Download CV"}
          </Button>
        </Row>
      </Container>

      {/* CV Büyük Önizleme Modalı */}
      <Modal
        show={showPreview}
        onHide={() => setShowPreview(false)}
        size="xl"
        centered
        contentClassName="project-preview-modal"
      >
        <Modal.Header closeButton closeVariant="white" className="border-0 pb-2">
          <Modal.Title style={{ fontSize: "1.15rem", color: "#F8FAFC" }}>
            {lang === "tr"
              ? "Muhammet Koç - Özgeçmiş (CV)"
              : "Muhammet Koç - Resume (CV)"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center pt-0 pb-4">
          <div style={{ overflowX: "auto" }}>
            <Document file={pdf} className="d-flex justify-content-center">
              <Page pageNumber={1} scale={width > 786 ? 1.65 : 0.62} />
            </Document>
          </div>
          <div className="mt-3">
            <Button
              variant="primary"
              href={pdf}
              target="_blank"
              rel="noreferrer"
              style={{ maxWidth: "220px" }}
            >
              <AiOutlineDownload />
              &nbsp;{lang === "tr" ? "CV İndir" : "Download CV"}
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}

export default ResumeNew;