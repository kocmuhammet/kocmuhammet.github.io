import React from "react";
import { Container, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiOutlineHome } from "react-icons/ai";
import { useLanguage } from "../LanguageContext";

function NotFound() {
  const { lang } = useLanguage();

  return (
    <Container fluid className="home-section d-flex align-items-center justify-content-center" style={{ minHeight: "82vh" }}>
      <div className="not-found-glass text-center">
        <div className="not-found-code">404</div>
        <h2 style={{ color: "#F8FAFC", marginBottom: "12px" }}>
          {lang === "tr" ? "Sayfa Derlenemedi (Not Found)" : "Page Failed to Compile (404)"}
        </h2>
        <p style={{ color: "#94A3B8", maxWidth: "460px", margin: "0 auto 24px auto" }}>
          {lang === "tr"
            ? "Aradığınız rota taşınmış veya hiç var olmamış olabilir. Ana sayfaya dönerek projelerimi inceleyebilirsiniz."
            : "The route you requested does not exist or has been moved. Return to the homepage to explore my work."}
        </p>
        <Button as={Link} to="/" variant="primary" style={{ padding: "10px 24px" }}>
          <AiOutlineHome style={{ marginRight: "8px", marginBottom: "2px" }} />
          {lang === "tr" ? "Ana Sayfaya Dön" : "Back to Home"}
        </Button>
      </div>
    </Container>
  );
}

export default NotFound;