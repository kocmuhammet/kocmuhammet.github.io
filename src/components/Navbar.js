import React, { useState, useEffect } from "react";
import Navbar from "react-bootstrap/Navbar";
import Nav from "react-bootstrap/Nav";
import Container from "react-bootstrap/Container";
import logo from "../Assets/logoqu.png";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { ImBlog } from "react-icons/im";
import {
  AiFillGithub,
  AiOutlineHome,
  AiOutlineFundProjectionScreen,
  AiOutlineUser,
} from "react-icons/ai";
import { FaRobot } from "react-icons/fa";
import { CgFileDocument } from "react-icons/cg";
import { MdLanguage } from "react-icons/md";
import { useLanguage } from "../LanguageContext";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const { lang, toggleLanguage } = useLanguage();

  useEffect(() => {
    function scrollHandler() {
      if (window.scrollY >= 20) {
        updateNavbar(true);
      } else {
        updateNavbar(false);
      }
    }
    window.addEventListener("scroll", scrollHandler);
    return () => window.removeEventListener("scroll", scrollHandler);
  }, []);

  return (
    <Navbar
      expanded={expand}
      fixed="top"
      expand="md"
      className={navColour ? "sticky" : "navbar"}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex">
          <img src={logo} className="img-fluid logo" alt="brand" />
        </Navbar.Brand>
        <Navbar.Toggle
          aria-controls="responsive-navbar-nav"
          onClick={() => {
            updateExpanded(expand ? false : "expanded");
          }}
        >
          <span></span>
          <span></span>
          <span></span>
        </Navbar.Toggle>
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto" defaultActiveKey="#home">
            <Nav.Item>
              <Nav.Link as={Link} to="/" onClick={() => updateExpanded(false)}>
                <AiOutlineHome style={{ marginBottom: "2px" }} />{" "}
                {lang === "tr" ? "Ana Sayfa" : "Home"}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                as={Link}
                to="/company"
                onClick={() => updateExpanded(false)}
              >
                <FaRobot style={{ marginBottom: "2px" }} />{" "}
                {lang === "tr" ? "Sanal Şirket" : "AI Company"}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                as={Link}
                to="/about"
                onClick={() => updateExpanded(false)}
              >
                <AiOutlineUser style={{ marginBottom: "2px" }} />{" "}
                {lang === "tr" ? "Hakkımda" : "About"}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                as={Link}
                to="/project"
                onClick={() => updateExpanded(false)}
              >
                <AiOutlineFundProjectionScreen
                  style={{ marginBottom: "2px" }}
                />{" "}
                {lang === "tr" ? "Projelerim" : "Projects"}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                as={Link}
                to="/sertifika"
                onClick={() => updateExpanded(false)}
              >
                <AiOutlineFundProjectionScreen
                  style={{ marginBottom: "2px" }}
                />{" "}
                {lang === "tr" ? "Sertifikalarım" : "Certificates"}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                as={Link}
                to="/resume"
                onClick={() => updateExpanded(false)}
              >
                <CgFileDocument style={{ marginBottom: "2px" }} />{" "}
                {lang === "tr" ? "CV" : "Resume"}
              </Nav.Link>
            </Nav.Item>

            <Nav.Item>
              <Nav.Link
                href="https://www.linkedin.com/in/muhammetkoc0"
                target="_blank"
                rel="noreferrer"
              >
                <ImBlog style={{ marginBottom: "2px" }} /> Blog
              </Nav.Link>
            </Nav.Item>

            {/* Hızlı Komut Paleti Kısayol Rozeti */}
            <Nav.Item className="d-none d-lg-flex align-items-center ms-2">
              <span
                className="navbar-kbd-hint"
                onClick={() =>
                  window.dispatchEvent(
                    new KeyboardEvent("keydown", { key: "k", ctrlKey: true })
                  )
                }
                title={
                  lang === "tr" ? "Hızlı Komut Paleti" : "Quick Command Palette"
                }
              >
                Ctrl + K
              </span>
            </Nav.Item>

            {/* TR / EN Dil Değiştirme Butonu */}
            <Nav.Item className="fork-btn">
              <Button
                onClick={() => {
                  toggleLanguage();
                  updateExpanded(false);
                }}
                className="fork-btn-inner"
                title={lang === "tr" ? "Switch to English" : "Türkçe'ye Geç"}
              >
                <MdLanguage style={{ fontSize: "1.2em", marginBottom: "2px" }} />{" "}
                {lang === "tr" ? "EN" : "TR"}
              </Button>
            </Nav.Item>

            {/* GitHub Profil Butonu */}
            <Nav.Item className="fork-btn">
              <Button
                href="https://github.com/kocmuhammet"
                target="_blank"
                rel="noreferrer"
                className="fork-btn-inner"
              >
                <AiFillGithub style={{ fontSize: "1.2em" }} />{" "}
                {lang === "tr" ? "Profilim" : "GitHub"}
              </Button>
            </Nav.Item>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;