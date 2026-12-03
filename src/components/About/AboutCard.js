import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";
import { useLanguage } from "../../LanguageContext";

function AboutCard() {
  const { lang } = useLanguage();

  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            {lang === "tr"
              ? "Kodlama dışında, beni yaratıcı ve ilham verici tutan aktivitelerle ilgilenmeyi seviyorum:"
              : "Apart from coding, here are some other activities that keep me creative and inspired:"}
          </p>

          <ul>
            <li className="about-activity">
              <ImPointRight /> {lang === "tr" ? "Oyun Oynamak 🎮" : "Playing Games 🎮"}
            </li>
            <li className="about-activity">
              <ImPointRight /> {lang === "tr" ? "Blog Yazmak ✍️" : "Writing Tech Blogs ✍️"}
            </li>
            <li className="about-activity">
              <ImPointRight /> {lang === "tr" ? "Seyahat Etmek 🌍" : "Traveling 🌍"}
            </li>
            <li className="about-activity">
              <ImPointRight /> {lang === "tr" ? "Kamp Yapmak ⛺" : "Camping ⛺"}
            </li>
          </ul>
          <br />

          <p style={{ color: "rgb(155 126 172)" }}>
            {lang === "tr"
              ? '"Fark yaratan şeyler inşa etmeye gayret edin!"'
              : '"Strive to build things that make a difference!"'}
          </p>
          <footer className="blockquote-footer">Muhammet Koç</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;