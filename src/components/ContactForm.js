import React, { useState } from "react";
import { Row, Col, Form, Button } from "react-bootstrap";
import { BsSend, BsCheckCircleFill } from "react-icons/bs";
import { useLanguage } from "../LanguageContext";

function ContactForm() {
  const { lang } = useLanguage();
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    // web3forms.com adresinden ücretsiz aldığın anahtarı buraya yaz:
    formData.append("access_key", "eec1b084-1feb-432a-b4ca-36b0da15ccc8");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <Row className="justify-content-center mt-4 mb-5">
      <Col lg={7} md={9}>
        <div className="contact-glass-box">
          <h3 style={{ color: "#F8FAFC", marginBottom: "8px", fontSize: "1.35rem" }}>
            {lang === "tr" ? "Doğrudan Mesaj Gönder" : "Send a Direct Message"}
          </h3>
          <p style={{ color: "#94A3B8", fontSize: "0.9rem", marginBottom: "22px" }}>
            {lang === "tr"
              ? "Proje teklifleri, iş/staj fırsatları veya sorularınız için formu doldurabilirsiniz."
              : "Fill out the form below for project inquiries, job opportunities, or questions."}
          </p>

          {status === "success" ? (
            <div className="contact-success-alert">
              <BsCheckCircleFill size={26} style={{ color: "#10b981", marginBottom: "8px" }} />
              <div>
                {lang === "tr"
                  ? "Mesajınız başarıyla iletildi! En kısa sürede dönüş yapacağım."
                  : "Your message has been sent! I will get back to you soon."}
              </div>
              <Button
                variant="primary"
                size="sm"
                className="mt-3"
                onClick={() => setStatus("idle")}
              >
                {lang === "tr" ? "Yeni Mesaj Gönder" : "Send Another"}
              </Button>
            </div>
          ) : (
            <Form onSubmit={handleSubmit} className="text-start">
              <Row>
                <Col md={6} className="mb-3">
                  <Form.Control
                    type="text"
                    name="name"
                    required
                    className="obsidian-input"
                    placeholder={lang === "tr" ? "Adınız Soyadınız" : "Your Name"}
                  />
                </Col>
                <Col md={6} className="mb-3">
                  <Form.Control
                    type="email"
                    name="email"
                    required
                    className="obsidian-input"
                    placeholder={lang === "tr" ? "E-posta Adresiniz" : "Your Email"}
                  />
                </Col>
              </Row>
              <div className="mb-3">
                <Form.Control
                  type="text"
                  name="subject"
                  required
                  className="obsidian-input"
                  placeholder={lang === "tr" ? "Konu" : "Subject"}
                />
              </div>
              <div className="mb-3">
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="message"
                  required
                  className="obsidian-input"
                  placeholder={lang === "tr" ? "Mesajınız..." : "Your message..."}
                />
              </div>

              {status === "error" && (
                <p style={{ color: "#f87171", fontSize: "0.88rem" }}>
                  {lang === "tr"
                    ? "Mesaj gönderilirken bir hata oluştu. Lütfen LinkedIn üzerinden ulaşın."
                    : "Something went wrong. Please reach out via LinkedIn."}
                </p>
              )}

              <div className="text-center">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={status === "sending"}
                  style={{ padding: "10px 30px" }}
                >
                  <BsSend style={{ marginRight: "8px" }} />
                  {status === "sending"
                    ? lang === "tr"
                      ? "Gönderiliyor..."
                      : "Sending..."
                    : lang === "tr"
                    ? "Mesajı Gönder"
                    : "Send Message"}
                </Button>
              </div>
            </Form>
          )}
        </div>
      </Col>
    </Row>
  );
}

export default ContactForm;