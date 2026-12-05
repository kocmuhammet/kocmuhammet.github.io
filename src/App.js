import React, { useState, useEffect } from "react";
import Preloader from "../src/components/Pre";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Sertifika from "./components/Sertifika/sertifika";
import Footer from "./components/Footer";
import Resume from "./components/Resume/ResumeNew";
import NotFound from "./components/NotFound";
import { HashRouter as Router, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Particle from "./components/Particle";
import { LanguageProvider } from "./LanguageContext";
import AiChatBot from "./components/AiChatBot";
import ScrollEnhancements from "./components/ScrollEnhancements";
import CommandPalette from "./components/CommandPalette";
import VirtualCompany from "./components/Company/VirtualCompany";

import "./style.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  const [load, updateLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      updateLoad(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <LanguageProvider>
      <Router>
        <Preloader load={load} />
        <div className="App" id={load ? "no-scroll" : "scroll"}>
          <CommandPalette />
          <Navbar />
          <ScrollEnhancements />
          <Particle />
          <ScrollToTop />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/company" element={<VirtualCompany />} />
            <Route path="/project" element={<Projects />} />
            <Route path="/sertifika" element={<Sertifika />} />
            <Route path="/about" element={<About />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="*" element={<NotFound />} />
          </Routes>

          <Footer />
          <AiChatBot />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;