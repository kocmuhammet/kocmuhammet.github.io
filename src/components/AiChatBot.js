import React, { useState, useRef, useEffect } from "react";
import { BsRobot, BsSend, BsXLg, BsArrowClockwise } from "react-icons/bs";
import { useLanguage } from "../LanguageContext";

function AiChatBot() {
  const { lang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const initialMessage =
    lang === "tr"
      ? "Merhaba! 👋 Ben Muhammet'in portföy asistanıyım. Eğitimi, CallMetric AI ve VBT stajları, projeleri (Nexus KDS, Isıl Konfor, Avukat Sitesi vb.), kullandığı diller veya iletişim bilgileri hakkında her şeyi sorabilirsin!"
      : "Hi there! 👋 I'm Muhammet's portfolio assistant. Ask me anything about his education, internships (CallMetric AI, VBT), projects (Nexus DSS, Thermal Comfort App), tech stack, or contact details!";

  const [messages, setMessages] = useState([
    { sender: "bot", text: initialMessage },
  ]);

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
          "Projeleri neler?",
          "Staj deneyimleri",
          "Hangi dilleri biliyor?",
          "Sertifikaları neler?",
          "Nasıl ulaşabilirim?",
        ]
      : [
          "Who is Muhammet?",
          "Top projects?",
          "Internship experience",
          "Tech stack?",
          "Certificates?",
          "Contact info",
        ];

  // Türkçe karakterleri sadeleştirerek yazım farklılıklarını tolere eder
  const normalizeText = (text) => {
    return text
      .toLowerCase()
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ı/g, "i")
      .replace(/İ/g, "i")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9\s]/g, " ")
      .trim();
  };

  // Puanlama tabanlı kapsamlı bilgi bankası
  const knowledgeBase = [
    {
      keywords: ["merhaba", "selam", "hi", "hello", "hey", "nasilsin", "gunaydin", "iyi aksamlar"],
      weight: 2,
      tr: "Merhaba! 👋 Hoş geldin. Muhammet'in projeleri, staj deneyimleri, üniversite eğitimi veya teknik yetkinlikleri hakkında merak ettiklerini sorabilirsin.",
      en: "Hello! 👋 Welcome. Feel free to ask about Muhammet's software projects, internships, education, or technical skills.",
    },
    {
      keywords: ["kim", "hakkinda", "tanit", "kendini", "muhammet", "nereli", "yas", "memleket", "istanbul", "mugla", "who", "about"],
      weight: 2,
      tr: "Muhammet Koç, Muğla Sıtkı Koçman Üniversitesi Bilişim Sistemleri Mühendisliği son sınıf öğrencisidir (İstanbul / Muğla). Backend mimarileri, karar destek/optimizasyon sistemleri, Flutter mobil uygulamalar ve modern web geliştirme alanlarında ürünler inşa etmektedir.",
      en: "Muhammet Koç is a senior Information Systems Engineering student at Muğla Sıtkı Koçman University. He specializes in backend architectures, decision support optimization systems, Flutter mobile apps, and modern web development.",
    },
    {
      keywords: ["egitim", "okul", "universite", "bolum", "mezun", "lise", "okuyor", "sinif", "education", "university", "degree", "study"],
      weight: 3,
      tr: "🎓 Eğitim Bilgileri:\n• Muğla Sıtkı Koçman Üniversitesi – Bilişim Sistemleri Mühendisliği (Lisans, Son Sınıf)\n• Bostaniçi Mesleki ve Teknik Anadolu Lisesi – Bilişim Teknolojileri Bölümü Mezunu",
      en: "🎓 Education:\n• Muğla Sıtkı Koçman University – B.Sc. in Information Systems Engineering (Senior)\n• Bostaniçi Vocational & Technical High School – Information Technologies",
    },
    {
      keywords: ["nexus", "lojistik", "kds", "karar destek", "afad", "kurye", "optimizasyon", "ahp", "topsis", "tsp", "logistics", "dss"],
      weight: 4,
      tr: "🚀 Nexus Bütünleşik Lojistik Karar Destek Platformu:\nPython ve Streamlit ile geliştirilmiş çok modüllü bir KDS sistemidir. AFAD acil durum lojistiği, şehir içi kurye rota optimizasyonu (TSP), şehirler arası kargo ve tıbbi soğuk zincir taşımacılığı için AHP, TOPSIS ve K-Means algoritmalarını kullanır.\n🔗 Canlı Demo: nexuskds.streamlit.app",
      en: "🚀 Nexus Integrated Logistics DSS:\nA multi-module Python & Streamlit decision support platform implementing AHP, TOPSIS, TSP routing optimization, and K-Means clustering for disaster relief, urban couriers, and medical cold-chain transport.\n🔗 Live Demo: nexuskds.streamlit.app",
    },
    {
      keywords: ["isil", "konfor", "giyim", "kiyafet", "hava", "akilli saat", "biyometrik", "flutter", "mobil", "uygulama", "thermal", "comfort", "mobile", "app"],
      weight: 4,
      tr: "📱 Kişiselleştirilmiş Isıl Konfor Rehberi:\nFlutter, Dart, Riverpod ve Firebase kullanılarak geliştirilen yapay zeka destekli mobil uygulamadır. Open-Meteo hava durumu verileri ile biyometrik/giyilebilir cihaz verilerini ASHRAE 55 standartlarına göre analiz ederek kişiye özel kıyafet tavsiyesi sunar.",
      en: "📱 Personalized Thermal Comfort Guide:\nA Flutter & Firebase mobile application that combines real-time Open-Meteo weather metrics and wearable biometric data using an ASHRAE 55-inspired model to recommend daily outfits.",
    },
    {
      keywords: ["avukat", "hukuk", "zehra", "web sitesi", "kurumsal", "law", "attorney", "lawyer", "website"],
      weight: 4,
      tr: "⚖️ Avukat Web Sitesi (zehrabegumyildiz.av.tr):\nHukuk blogu, uzmanlık alanları tanıtımı ve müvekkil iletişim modüllerinden oluşan 3 modüllü, mobil uyumlu kurumsal web arayüzüdür.",
      en: "⚖️ Corporate Law Website (zehrabegumyildiz.av.tr):\nA responsive 3-module corporate legal website featuring a legal blog, practice area overviews, and client contact channels.",
    },
    {
      keywords: ["seri pazar", "seripazar", "ikinci el", "pazaryeri", "ilan", "marketplace"],
      weight: 4,
      tr: "🛒 Seri Pazar (seripazar.vercel.app):\nFirebase tabanlı altyapı, çoklu fotoğraf galerisi, kategori/fiyat filtreleme, gizli yönetici paneli ve WhatsApp hızlı sipariş entegrasyonuna sahip ikinci el ilan platformudur.",
      en: "🛒 Seri Pazar (seripazar.vercel.app):\nA Firebase-backed secondhand marketplace with multi-photo carousels, category/price filtering, an admin panel, and instant WhatsApp order links.",
    },
    {
      keywords: ["proje", "projeler", "calisma", "neler yapti", "uygulamalar", "portfoy", "github", "project", "projects", "portfolio", "built"],
      weight: 2,
      tr: "📂 Öne Çıkan Projeleri:\n1. Nexus Bütünleşik Lojistik Karar Destek Platformu (Python, Streamlit)\n2. Kişiselleştirilmiş Isıl Konfor Rehberi (Flutter, Firebase)\n3. Avukat Web Sitesi (zehrabegumyildiz.av.tr)\n4. Seri Pazar İkinci El Pazaryeri (seripazar.vercel.app)\n5. C# Şehiriçi Ulaşım & Sinema Büfe Sistemleri ve Python Görüntü İşleme.",
      en: "📂 Featured Projects:\n1. Nexus Integrated Logistics DSS (Python, Streamlit)\n2. Personalized Thermal Comfort Guide (Flutter, Firebase)\n3. Corporate Law Website (zehrabegumyildiz.av.tr)\n4. Seri Pazar Marketplace (seripazar.vercel.app)\n5. C# Urban Transit & POS Systems and Python Image Processing.",
    },
    {
      keywords: ["staj", "deneyim", "is", "tecrube", "callmetric", "auzef", "vbt", "vaski", "calisti", "sirket", "intern", "internship", "experience", "work", "company"],
      weight: 3,
      tr: "💼 Staj & İş Deneyimleri:\n• CallMetric AI (Yazılım Ar-Ge Stajyeri): C# backend kod incelemeleri, KVKK uyumlu veri maskeleme ve QA test senaryoları.\n• İstanbul Üniversitesi AUZEF (Sistem Uzmanı Stajyeri): Sunucu/sanal makine kurulumu, yetkilendirme ve anlık bildirim sistemleri.\n• VBT Yazılım A.Ş. (Yazılım Stajyeri): Veritabanı, web/mobil geliştirme ve ağ altyapısı.\n• VASKİ Bilgi İşlem (Teknik Servis Stajyeri): Donanım/yazılım destek.",
      en: "💼 Work & Internship Experience:\n• CallMetric AI (Software R&D Intern): C# backend code reviews, KVKK data masking, and QA test suites.\n• Istanbul University AUZEF (Systems Specialist Intern): Server/VM setup, permissions, and notification systems.\n• VBT Software Inc. (Software Intern): Databases, web/mobile development, and networking.\n• VASKİ IT Dept. (IT Support Intern): Hardware & software troubleshooting.",
    },
    {
      keywords: ["teknoloji", "dil", "diller", "beceri", "yetenek", "stack", "arac", "csharp", "c", "python", "javascript", "react", "sql", "firebase", "git", "tech", "skill", "skills", "language", "tools"],
      weight: 3,
      tr: "🛠️ Teknik Beceri Seti:\n• Programlama Dilleri: C#, Python, JavaScript, Dart, C, SQL, Java, HTML5, CSS3\n• Çatılar & Platformlar: Flutter, React, Node.js, Streamlit, .NET\n• Veritabanı & Araçlar: SQL Server, MySQL, Firebase, Git/GitHub, Android Studio, VS Code",
      en: "🛠️ Technical Stack:\n• Languages: C#, Python, JavaScript, Dart, C, SQL, Java, HTML5, CSS3\n• Frameworks: Flutter, React, Node.js, Streamlit, .NET\n• Databases & Tools: SQL Server, MySQL, Firebase, Git/GitHub, Android Studio, VS Code",
    },
    {
      keywords: ["sertifika", "kurs", "btk", "udemy", "belge", "certificate", "certificates", "course", "courses"],
      weight: 3,
      tr: "🏅 Sertifikalar & Eğitimler:\n• VBT Yazılım A.Ş. Staj Tamamlama Sertifikası\n• BTK Akademi: İşletim Sistemlerine Giriş, HTML5 ile Web Geliştirme\n• Udemy: Veri Yapıları ve Algoritmalar, Geliştirerek C# Öğrenimi, C Programlama, Python ile Makine Öğrenmesi",
      en: "🏅 Certificates & Courses:\n• VBT Software Inc. Internship Completion Certificate\n• BTK Akademi: Intro to Operating Systems, HTML5 Web Development\n• Udemy: Data Structures & Algorithms, Applied C#, C Programming, Machine Learning with Python",
    },
    {
      keywords: ["hobi", "bos zaman", "ilgi", "oyun", "kamp", "seyahat", "blog", "hobby", "hobbies", "interests"],
      weight: 3,
      tr: "🎯 İlgi Alanları & Hobiler:\nKodlama dışında bilgisayar oyunları oynamayı, teknik blog yazıları kaleme almayı, yeni yerler keşfetmeyi ve doğada kamp yapmayı seviyor.",
      en: "🎯 Hobbies & Interests:\nOutside of coding, Muhammet enjoys gaming, writing technical blog posts, traveling, and camping in nature.",
    },
    {
      keywords: ["iletisim", "ulas", "linkedin", "mail", "eposta", "mesaj", "cv", "ozgecmis", "teklif", "ise alim", "contact", "reach", "email", "resume", "hire"],
      weight: 3,
      tr: "📬 İletişim & CV:\n• LinkedIn: linkedin.com/in/muhammetkoc0\n• GitHub: github.com/kocmuhammet\n• Sayfanın en altındaki 'Doğrudan Mesaj Gönder' formunu doldurabilir veya üst menüdeki CV sekmesinden özgeçmişini inceleyip indirebilirsin.",
      en: "📬 Contact & Resume:\n• LinkedIn: linkedin.com/in/muhammetkoc0\n• GitHub: github.com/kocmuhammet\n• You can use the 'Send a Direct Message' form at the bottom of the page or view/download his CV from the Resume tab above.",
    },
  ];

  const getBotResponse = (rawQuery) => {
    const normalizedQuery = normalizeText(rawQuery);
    const queryWords = normalizedQuery.split(/\s+/).filter((w) => w.length > 1);

    let bestMatch = null;
    let highestScore = 0;

    for (const item of knowledgeBase) {
      let score = 0;
      for (const kw of item.keywords) {
        if (normalizedQuery.includes(kw)) {
          score += item.weight * 2;
        } else {
          for (const word of queryWords) {
            if (word.startsWith(kw) || (kw.length > 3 && kw.startsWith(word))) {
              score += item.weight;
            }
          }
        }
      }
      if (score > highestScore) {
        highestScore = score;
        bestMatch = item;
      }
    }

    if (bestMatch && highestScore > 0) {
      return lang === "tr" ? bestMatch.tr : bestMatch.en;
    }

    return lang === "tr"
      ? "Sorunu tam eşleştiremedim ama şu konularda yardımcı olabilirim:\n• Eğitim & Üniversite geçmişi\n• CallMetric AI, AUZEF ve VBT stajları\n• Nexus KDS, Isıl Konfor ve Web projeleri\n• Bildiği yazılım dilleri ve sertifikaları\nAşağıdaki hazır sorulardan birine tıklayabilir veya daha kısa bir anahtar kelimeyle sorabilirsin!"
      : "I couldn't find an exact match for that, but I can tell you about:\n• Education & University\n• CallMetric AI, AUZEF & VBT internships\n• Nexus DSS, Thermal Comfort & Web projects\n• Programming languages & certificates\nTry clicking one of the quick questions below!";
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
    }, 350);
  };

  const handleReset = () => {
    setMessages([{ sender: "bot", text: initialMessage }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="ai-chatbot-wrapper">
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
            <div className="d-flex align-items-center gap-1">
              <button
                className="ai-close-btn"
                onClick={handleReset}
                title={lang === "tr" ? "Sohbeti Sıfırla" : "Reset Chat"}
                aria-label="Sıfırla"
              >
                <BsArrowClockwise size={17} />
              </button>
              <button
                className="ai-close-btn"
                onClick={() => setIsOpen(false)}
                title={lang === "tr" ? "Kapat" : "Close"}
                aria-label="Kapat"
              >
                <BsXLg size={15} />
              </button>
            </div>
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

          <form className="ai-chat-input-area" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === "tr"
                  ? "Örn: CallMetric stajında ne yaptın?"
                  : "e.g., What did you do at CallMetric?"
              }
            />
            <button type="submit" aria-label="Gönder">
              <BsSend />
            </button>
          </form>
        </div>
      )}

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