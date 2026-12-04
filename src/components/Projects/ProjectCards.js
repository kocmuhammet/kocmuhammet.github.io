import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { useLanguage } from "../../LanguageContext";

function ProjectCards(props) {
  const [showPreview, setShowPreview] = useState(false);
  const { lang } = useLanguage();

  return (
    <>
      <Card className="project-card-view h-100 d-flex flex-column">
        <div
          className="project-img-wrapper"
          onClick={() => setShowPreview(true)}
          title={
            lang === "tr"
              ? "Görseli büyütmek için tıklayın"
              : "Click to enlarge image"
          }
          style={{ cursor: "zoom-in" }}
        >
          <Card.Img variant="top" src={props.imgPath} alt={props.title} />
        </div>

        <Card.Body className="d-flex flex-column flex-grow-1">
          <Card.Title className="project-card-title">{props.title}</Card.Title>

          {/* Teknoloji Rozetleri (Tech Badges) */}
          {props.tags && props.tags.length > 0 && (
            <div className="project-tags-wrapper mb-3">
              {props.tags.map((tag, index) => (
                <span key={index} className="project-tech-badge">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <Card.Text className="project-card-text flex-grow-1">
            {props.description}
          </Card.Text>

          <div className="project-card-buttons mt-auto pt-3">
            {props.ghLink && (
              <Button
                variant="primary"
                href={props.ghLink}
                target="_blank"
                rel="noreferrer"
              >
                <BsGithub /> &nbsp;
                {props.isBlog ? "Blog" : "GitHub"}
              </Button>
            )}

            {!props.isBlog && props.demoLink && (
              <Button
                variant="primary"
                href={props.demoLink}
                target="_blank"
                rel="noreferrer"
              >
                <CgWebsite /> &nbsp;
                {lang === "tr" ? "Canlı Site" : "Live Demo"}
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>

      {/* Fotoğrafa tıklandığında açılan büyük kart önizlemesi */}
      <Modal
        show={showPreview}
        onHide={() => setShowPreview(false)}
        size="lg"
        centered
        contentClassName="project-preview-modal"
      >
        <Modal.Header closeButton closeVariant="white" className="border-0 pb-2">
          <Modal.Title style={{ fontSize: "1.2rem", color: "#F8FAFC" }}>
            {props.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center pt-0 pb-4">
          <img
            src={props.imgPath}
            alt={props.title}
            className="img-fluid rounded mb-3"
            style={{
              maxHeight: "65vh",
              border: "1px solid rgba(192, 132, 252, 0.35)",
            }}
          />
          {props.tags && props.tags.length > 0 && (
            <div className="project-tags-wrapper mb-3 justify-content-center">
              {props.tags.map((tag, index) => (
                <span key={index} className="project-tech-badge">
                  {tag}
                </span>
              ))}
            </div>
          )}
          <p
            style={{
              color: "#CBD5E1",
              fontSize: "0.95rem",
              textAlign: "left",
              marginBottom: "16px",
              padding: "0 8px",
            }}
          >
            {props.description}
          </p>

          {props.caseStudy && (
            <div className="case-study-grid text-start mb-3">
              <div className="case-study-box">
                <div className="case-study-label">🎯 Problem</div>
                <div className="case-study-val">{props.caseStudy.problem}</div>
              </div>
              <div className="case-study-box">
                <div className="case-study-label">
                  {lang === "tr" ? "⚙️ Çözüm Mimarisi" : "⚙️ Architecture"}
                </div>
                <div className="case-study-val">
                  {props.caseStudy.architecture}
                </div>
              </div>
              <div className="case-study-box">
                <div className="case-study-label">
                  {lang === "tr" ? "📈 Çıktı & Etki" : "📈 Outcome"}
                </div>
                <div className="case-study-val">{props.caseStudy.impact}</div>
              </div>
            </div>
          )}

          <div className="d-flex justify-content-center gap-3">
            {props.ghLink && (
              <Button
                variant="primary"
                href={props.ghLink}
                target="_blank"
                rel="noreferrer"
              >
                <BsGithub /> &nbsp;
                {props.isBlog ? "Blog" : "GitHub"}
              </Button>
            )}
            {!props.isBlog && props.demoLink && (
              <Button
                variant="primary"
                href={props.demoLink}
                target="_blank"
                rel="noreferrer"
              >
                <CgWebsite /> &nbsp;
                {lang === "tr" ? "Canlı Site" : "Live Demo"}
              </Button>
            )}
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ProjectCards;