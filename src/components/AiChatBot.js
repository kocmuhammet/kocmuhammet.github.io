import React, { useState, useRef, useEffect } from "react";
import { BsRobot, BsSend, BsXLg } from "react-icons/bs";
import { useLanguage } from "../LanguageContext";

function AiChatBot() {
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const initialMessage =
    lang === "tr"
      ? "Merhaba! 👋 Ben Muhammet'in sanal portföy asistanıyım. Eğitim geçmişi, staj deneyimleri, geliştirdiği projeler veya teknik becerileri hakkında merak ettiklerini sorabilirsin."
      : "Hi there! 👋 I'm Muhammet's virtual portfolio assistant. Ask me anything about his education, internships, software projects, or tech stack.";

  const [messages, setMessages] = useState([
    { sender: "bot", text: initialMessage },
  ]);

  // Dil değiştiğinde ilk karşılama mesajını güncelle
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].sender === "bot") {
        return [{ sender: "bot", text: initialMessage }];
      }
      return prev;
    });
  }, [lang, initialMessage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  const quickQuestions =
    lang === "tr"
      ? [
          "Muhammet kimdir?",
          "Öne çıkan projeleri neler?",
          "Staj deneyimleri neler?",
          "Hangi teknolojileri kullanıyor?",
          "Nasıl iletişime geçebilirim?",
        ]
      : [
          "Who is Muhammet?",
          "What are his top projects?",
          "Internship experience?",
          "What is his tech stack?",
          "How can I contact him?",
        ];

  const getBotResponse = (query) => {
    const q = query.toLowerCase();

    if (lang === "tr") {
      if (q.includes("kim") || q.includes("hakkında") || q.includes("eğitim") || q.includes("okul") || q.includes("üniversite")) {
        return "Muhammet Koç, Muğla Sıtkı Koçman Üniversitesi Bilişim Sistemleri Mühendisliği son sınıf öğrencisidir. Backend mimarileri, karar destek/optimizasyon sistemleri, mobil uygulama geliştirme (Flutter) ve modern web arayüzleri üzerine uzmanlaşmaktadır.";
      }
      if (q.includes("nexus") || q.includes("lojistik") || q.includes("karar destek")) {
        return "🚀 Nexus Bütünleşik Lojistik Karar Destek Platformu: Python ve Streamlit ile geliştirdiği çok modüllü bir KDS sistemidir. AFAD acil durum lojistiği, şehir içi kurye rota optimizasyonu (TSP), şehirler arası kargo ve tıbbi soğuk zincir taşımacılığı için AHP, TOPSIS ve K-Means algoritmalarını içerir. Canlı demo: nexuskds.streamlit.app";
      }
      if (q.includes("ısıl") || q.includes("konfor") || q.includes("mobil") || q.includes("flutter")) {
        return "📱 Kişiselleştirilmiş Isıl Konfor Rehberi: Flutter, Dart, Riverpod ve Firebase kullanarak geliştirdiği yapay zeka destekli mobil uygulamadır. Open-Meteo anlık hava durumu verileri ile biyometrik/giyilebilir cihaz verilerini analiz ederek kişiye özel günlük kıyafet önerileri sunar.";
      }
      if (q.includes("proje") || q.includes("çalışma") || q.includes("neler yapt")) {
        return "Muhammet'in öne çıkan projeleri:\n• Nexus Bütünleşik Lojistik Karar Destek Sistemi (Python, Streamlit, AHP/TOPSIS/TSP)\n• Kişiselleştirilmiş Isıl Konfor Rehberi (Flutter, Dart, Firebase)\n• Avukat Zehra Begüm Yıldız Kurumsal Web Sitesi (zehrabegumyildiz.av.tr)\n• Seri Pazar İkinci El Pazaryeri (seripazar.vercel.app)\n• C# Şehiriçi Ulaşım, Sinema Büfe ve Python Görüntü İşleme uygulamaları.";
      }
      if (q.includes("staj") || q.includes("deneyim") || q.includes("iş") || q.includes("callmetric") || q.includes("vbt")) {
        return "💼 Staj & İş Deneyimleri:\n• CallMetric AI (Yazılım Ar-Ge Stajyeri): C# backend kod incelemeleri, KVKK uyumlu veri maskeleme ve QA test senaryoları.\n• İstanbul Üniversitesi AUZEF (Sistem Uzmanı Stajyeri): Sanal makine/sunucu kurulumu ve yetkilendirme yönetimi.\n• VBT Yazılım A.Ş. (Stajyer Öğrenci): Veritabanı, web/mobil geliştirme ve ağ altyapısı çalışmaları.";
      }
      if (q.includes("teknoloji") || q.includes("dil") || q.includes("beceri") || q.includes("stack") || q.includes("araç")) {
        return "🛠️ Teknik Yığını:\n• Diller: C#, Python, JavaScript, Dart, C, SQL, Java, HTML5/CSS3\n• Çatılar & Araçlar: Flutter, React, Node.js, Streamlit, Firebase, SQL Server, MySQL, Git/GitHub.";
      }
      if (q.includes("iletişim") || q.includes("ulaş") || q.includes("linkedin") || q.includes("github") || q.includes("cv")) {
        return "📬 Muhammet'e LinkedIn (linkedin.com/in/muhammetkoc0) veya GitHub (github.com/kocmuhammet) üzerinden doğrudan ulaşabilir, üst menüdeki CV sekmesinden özgeçmişini inceleyip indirebilirsin.";
      }
      if (q.includes("merhaba") || q.includes("selam")) {
        return "Merhaba! Sana nasıl yardımcı olabilirim? Projeleri, stajları veya kullandığı teknolojiler hakkında soru sorabilirsin.";
      }
      return "Bu konuda kesin detay elimde yok ama Muhammet'in Nexus KDS, Isıl Konfor Mobil Uygulaması, staj deneyimleri veya teknik yetkinlikleri hakkında bilgi verebilirim. Aşağıdaki hızlı sorulardan birini seçebilirsin!";
    } else {
      if (q.includes("who") || q.includes("about") || q.includes("education") || q.includes("university")) {
        return "Muhammet Koç is a senior Information Systems Engineering student at Muğla Sıtkı Koçman University, focusing on backend architectures, decision support optimization systems, Flutter mobile apps, and modern web development.";
      }
      if (q.includes("nexus") || q.includes("logistics") || q.includes("dss")) {
        return "🚀 Nexus Integrated Logistics DSS: A multi-module Python & Streamlit decision support system implementing AHP, TOPSIS, TSP, and K-Means algorithms for disaster relief, courier routing, and medical cold-chain transport (nexuskds.streamlit.app).";
      }
      if (q.includes("thermal") || q.includes("comfort") || q.includes("mobile") || q.includes("flutter")) {
        return "📱 Personalized Thermal Comfort Guide: A Flutter & Firebase mobile app combining real-time Open-Meteo weather metrics and wearable biometric data to recommend daily outfits.";
      }
      if (q.includes("project") || q.includes("work") || q.includes("portfolio")) {
        return "Key projects built by Muhammet:\n• Nexus Integrated Logistics DSS (Python, Streamlit)\n• Personalized Thermal Comfort Guide (Flutter, Firebase)\n• Corporate Law Firm Website (zehrabegumyildiz.av.tr)\n• Seri Pazar Secondhand Marketplace (seripazar.vercel.app)\n• C# Urban Transit & Python Image Processing apps.";
      }
      if (q.includes("intern") || q.includes("experience") || q.includes("work") || q.includes("callmetric")) {
        return "💼 Experience:\n• CallMetric AI (Software R&D Intern): C# backend reviews, KVKK data masking, and QA test suites.\n• Istanbul University AUZEF (Systems Specialist Intern): Server & VM administration.\n• VBT Software Inc. (Software Intern): Databases, web/mobile development, and networking.";
      }
      if (q.includes("tech") || q.includes("stack") || q.includes("skill") || q.includes("language")) {
        return "🛠️ Tech Stack:\n• Languages: C#, Python, JavaScript, Dart, C, SQL, Java, HTML5/CSS3\n• Frameworks & Tools: Flutter, React, Node.js, Streamlit, Firebase, SQL Server, MySQL, Git.";
      }
      if (q.includes("contact") || q.includes("reach") || q.includes("linkedin") || q.includes("github") || q.includes("resume")) {
        return "📬 You can connect with Muhammet on LinkedIn (linkedin.com/in/muhammetkoc0) or GitHub (github.com/kocmuhammet), or view/download his CV from the Resume tab above.";
      }
      if (q.includes("hi") || q.includes("hello")) {
        return "Hello! How can I help you today? Feel free to ask about Muhammet's projects, internships, or tech stack.";
      }
      return "I can tell you all about Muhammet's software projects (like Nexus DSS & Thermal Comfort App), his R&D internship at CallMetric AI, or his tech stack. Try clicking one of the quick questions below!";
    }
  };

  const sendMessage = (textToSend) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg = { sender: "user", text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const reply = getBotResponse(trimmed);
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
      setIsTyping(false);
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="ai-chatbot-wrapper">
      {/* Sohbet Penceresi */}
      {isOpen && (
        <div className="ai-chat-window">
          <div className="ai-chat-header">
            <div className="d-flex align-items-center gap-2">
              <div className="ai-avatar-badge">
                <BsRobot />
              </div>
              <div>
                <div className="ai-chat-title">
                  {lang === "tr" ? "Muhammet AI Asistan" : "Muhammet AI Assistant"}
                </div>
                <div className="ai-chat-status">
                  <span className="ai-status-dot"></span>
                  {lang === "tr" ? "Çevrimiçi" : "Online"}
                </div>
              </div>
            </div>
            <button
              className="ai-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Kapat"
            >
              <BsXLg />
            </button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`ai-msg-row ${msg.sender === "user" ? "user" : "bot"}`}
              >
                <div className="ai-msg-bubble">{msg.text}</div>
              </div>
            ))}
            {isTyping && (
              <div className="ai-msg-row bot">
                <div className="ai-msg-bubble typing-dots">
                  <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Hızlı Soru Çipleri */}
          <div className="ai-quick-chips">
            {quickQuestions.map((q, i) => (
              <button
                key={i}
                type="button"
                className="ai-chip-btn"
                onClick={() => sendMessage(q)}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Mesaj Yazma Alanı */}
          <form className="ai-chat-input-area" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "tr" ? "Bir soru sorun..." : "Ask a question..."
              }
            />
            <button type="submit" aria-label="Gönder">
              <BsSend />
            </button>
          </form>
        </div>
      )}

      {/* Sağ Alt Yüzen Sohbet Butonu */}
      <button
        className="ai-floating-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        title={lang === "tr" ? "AI Asistana Sor" : "Ask AI Assistant"}
      >
        {isOpen ? <BsXLg size={20} /> : <BsRobot size={26} />}
        {!isOpen && (
          <span className="ai-btn-label">
            {lang === "tr" ? "AI Asistan" : "Ask AI"}
          </span>
        )}
      </button>
    </div>
  );
}

export default AiChatBot;