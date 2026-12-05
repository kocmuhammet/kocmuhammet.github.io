import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import { useLanguage } from "../../LanguageContext";

import test from "../../Assets/Projects/test.jpg";
import hukuk from "../../Assets/Projects/hukuk.png";
import web from "../../Assets/Projects/web.png";
import yz from "../../Assets/Projects/yz.jpg";
import nexus from "../../Assets/Projects/nexus.png";
import sanalSirketImg from "../../Assets/Projects/sanal-sirket.png";

function Projects() {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState("all");

  const projectsData = [
    {
      id: 0,
      category: "ai",
      imgPath: sanalSirketImg,
      titleTr: "Sanal Yapay Zeka Şirketim (CEO + 6 Otonom Departman)",
      titleEn: "My Virtual AI Company (CEO + 6 Autonomous Departments)",
      descTr:
        "CEO orkestratörü liderliğinde 7/24 çalışan çoklu yapay zeka ajan sistemi. Web sitelerinin HTTP/SSL sağlığını izler, Gmail gelen kutusunu tarayıp yanıt taslakları oluşturur, gece sessiz modu ve sabah 08:30 brifingi üretir. Python, Gemini 3.5 Flash-Lite, Telegram Bot API, Firebase Firestore ve React ile canlı senkronize çalışır.",
      descEn:
        "A 24/7 multi-agent AI organization led by a CEO orchestrator. Monitors live web app HTTP/SSL health, scans Gmail inbox to draft replies, runs quiet hours with 08:30 AM executive briefings, and streams live telemetry via Python, Gemini 3.5 Flash-Lite, Telegram Bot API, Firebase Firestore, and React.",
      tags: ["Python", "Gemini AI", "Telegram Bot", "Firebase", "React", "Multi-Agent"],
      caseStudyTr: {
        problem:
          "Web projelerinin kesintisiz izlenmesi, e-posta yanıt taslaklarının hazırlanması ve günlük operasyon takibinin manuel zaman alması.",
        architecture:
          "Render bulut sunucusunda çalışan Python çoklu ajan orkestratörü, Gemini 3.5 Flash-Lite, Telegram Bot API ve Firebase Firestore canlı telemetri köprüsü.",
        impact:
          "Bilgisayar kapalıyken bile 7/24 kesintisiz izleme, gece sessiz modu, sabah 08:30 yönetici brifingi ve portföy üzerinde canlı sistem izleme sağlandı.",
      },
      caseStudyEn: {
        problem:
          "Manual overhead in 24/7 website uptime monitoring, priority email drafting, and daily operational tracking.",
        architecture:
          "Python multi-agent orchestrator on Render cloud, Gemini 3.5 Flash-Lite, Telegram Bot API, and Firebase Firestore real-time telemetry bridge.",
        impact:
          "Achieved 24/7 autonomous monitoring even when offline, quiet-hour buffering, 08:30 AM briefings, and live portfolio telemetry.",
      },
      ghLink: "https://github.com/kocmuhammet",
      demoLink: "https://kocmuhammet.github.io/#/company",
    },
    {
      id: 1,
      category: "data",
      imgPath: nexus,
      titleTr: "Nexus Bütünleşik Lojistik Karar Destek Platformu",
      titleEn: "Nexus Integrated Logistics Decision Support Platform",
      descTr:
        "Farklı lojistik ve taşımacılık ihtiyaçlarını tek merkezden yöneten karar destek sistemi (DSS) tasarladım; AFAD acil durum lojistiği, şehir içi kurye rota planlaması, şehirler arası kargo ve hastaneler arası tıbbi ürün (kan, aşı, organ) taşımacılığı için optimizasyon algoritmaları geliştirdim.",
      descEn:
        "Designed a Decision Support System (DSS) managing multi-modal logistics; implemented AHP, TOPSIS, TSP, and K-Means optimization algorithms for disaster relief, urban courier routing, intercity cargo, and medical cold-chain transport.",
      tags: ["Python", "Streamlit", "AHP & TOPSIS", "TSP", "K-Means", "Folium"],
      caseStudyTr: {
        problem:
          "Çok modlu acil durum ve tıbbi lojistik süreçlerinde manuel rota ve tesis seçiminin zaman kaybına yol açması.",
        architecture:
          "Python ve Streamlit üzerinde AHP/TOPSIS çok kriterli karar verme, TSP rota optimizasyonu ve K-Means kümeleme modülleri.",
        impact:
          "4 farklı lojistik senaryosunda interaktif harita (Folium/Pydeck) destekli anlık karar ve rota simülasyonu sağlandı.",
      },
      caseStudyEn: {
        problem:
          "Manual facility selection and routing delays in multi-modal emergency and medical cold-chain logistics.",
        architecture:
          "Multi-module Python & Streamlit platform integrating AHP/TOPSIS, TSP routing optimization, and K-Means clustering.",
        impact:
          "Delivered real-time interactive Folium/Pydeck map simulations across 4 critical logistics scenarios.",
      },
      ghLink: "https://github.com/kocmuhammet/nexus_kds",
      demoLink: "https://nexuskds.streamlit.app/",
    },
    {
      id: 2,
      category: "mobile",
      imgPath: yz,
      titleTr: "Kişiselleştirilmiş Isıl Konfor Rehberi",
      titleEn: "Personalized Thermal Comfort Guide",
      descTr:
        "Anlık hava durumu ve biyometrik verilere göre konfor analizi yapıp giyim tavsiyesi sunan yapay zeka destekli mobil uygulama geliştirdim; akıllı saat veri akışını ve hava durumu API'lerini entegre ettim.",
      descEn:
        "Developed a cross-platform mobile application analyzing real-time weather metrics and smartwatch biometric data using an ASHRAE 55-inspired algorithm to provide personalized daily clothing recommendations.",
      tags: ["Flutter", "Dart", "Riverpod", "Firebase", "Open-Meteo API"],
      caseStudyTr: {
        problem:
          "Standart hava durumu uygulamalarının kişisel biyometrik farklılıkları, yaş/VKİ ve fiziksel aktivite düzeyini hesaba katmaması.",
        architecture:
          "Flutter & Riverpod mimarisi, Cloud Firestore gerçek zamanlı senkronizasyon ve anahtarsız Open-Meteo hava/UV API entegrasyonu.",
        impact:
          "Adım sayısı, nabız ve anlık meteorolojik verilere göre kişiselleştirilmiş katmanlı giyim önerisi sunan mobil ürün.",
      },
      caseStudyEn: {
        problem:
          "Generic weather forecasts ignore personal biometric metrics, metabolic rate, and physical activity levels.",
        architecture:
          "Flutter & Riverpod state management, Cloud Firestore backend, and keyless Open-Meteo weather/AQI pipeline.",
        impact:
          "Delivered personalized daily outfit recommendations calibrated to step count, heart rate, and micro-climate data.",
      },
      ghLink: "https://github.com/kocmuhammet/isil_konfor",
      demoLink: "",
    },
    {
      id: 3,
      category: "web",
      imgPath: hukuk,
      titleTr: "Avukat Web Sitesi",
      titleEn: "Law Firm & Attorney Website",
      descTr:
        "Hukuk blogu, kurumsal ofis tanıtımı ve avukat kişisel sitesi olmak üzere 3 modüllü, modern ve kurumsal bir web arayüzü tasarladım.",
      descEn:
        "Designed and developed a modular 3-part corporate legal website featuring a legal blog, practice area overviews, and responsive client contact channels.",
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
      caseStudyTr: {
        problem:
          "Kişisel avukatlık profili, kurumsal ofis tanıtımı ve güncel hukuk makalelerinin tek çatı altında güven veren bir arayüzle sunulması ihtiyacı.",
        architecture:
          "Semantik HTML5, özel CSS3 grid mimarisi ve mobil uyumlu 3 modüllü ön yüz yapısı.",
        impact:
          "zehrabegumyildiz.av.tr alan adıyla canlıya alınarak müvekkil erişimi ve kurumsal dijital görünürlük sağlandı.",
      },
      caseStudyEn: {
        problem:
          "Need for a unified, trustworthy digital presence combining attorney profile, practice areas, and legal articles.",
        architecture:
          "Semantic HTML5, custom CSS3 responsive architecture, and a 3-module frontend layout.",
        impact:
          "Deployed live at zehrabegumyildiz.av.tr, streamlining client inquiries and corporate credibility.",
      },
      ghLink: "https://github.com/kocmuhammet/huhuk-sitesi",
      demoLink: "https://zehrabegumyildiz.av.tr/",
    },
    {
      id: 4,
      category: "web",
      imgPath: web,
      titleTr: "Kişisel Web Sitem",
      titleEn: "Personal Developer Portfolio",
      descTr:
        "Kişisel portfolyo sitem için React ve JavaScript tabanlı geliştirdiğim web uygulaması.",
      descEn:
        "Interactive developer portfolio built with React, Bootstrap, and custom Obsidian Zinc glassmorphism UI.",
      tags: ["React", "JavaScript", "Bootstrap", "CSS3"],
      ghLink: "https://github.com/kocmuhammet/kocmuhammet.github.io",
      demoLink: "https://kocmuhammet.github.io/",
    },
    {
      id: 5,
      category: "desktop",
      imgPath: test,
      titleTr: "Şehiriçi Ulaşım Sistemi",
      titleEn: "Urban Transit Card System",
      descTr:
        "Kartlı geçiş, biniş ve bakiye yönetimi içeren Akbil benzeri toplu taşıma sistemi simülasyonu geliştirdim.",
      descEn:
        "Developed a public transit smart-card simulation supporting fare calculation, boarding validation, and balance management.",
      tags: ["C#", ".NET", "OOP"],
      ghLink: "https://github.com/kocmuhammet/sehiriciulasimsistemi",
      demoLink: "",
    },
    {
      id: 6,
      category: "desktop",
      imgPath: test,
      titleTr: "Tatlı Sipariş Sistemi",
      titleEn: "Dessert Order Management System",
      descTr:
        "Restoran sipariş süreçleri için terminal tabanlı interaktif menü ve sipariş arayüzü programladım.",
      descEn:
        "Programmed an interactive terminal-based restaurant menu and order tracking system in C.",
      tags: ["C", "Algoritma", "CLI"],
      ghLink: "https://github.com/kocmuhammet/tatl-siparis-sistemi",
      demoLink: "",
    },
    {
      id: 7,
      category: "desktop",
      imgPath: test,
      titleTr: "Sinema Büfe Sistemi",
      titleEn: "Cinema Concession POS System",
      descTr:
        "C# kullanarak geliştirdiğim Sinema Büfe Sipariş Uygulaması.",
      descEn:
        "Built a cinema concession stand point-of-sale and ticket/snack billing application in C#.",
      tags: ["C#", "Windows Forms"],
      ghLink: "https://github.com/kocmuhammet/sinemabufesistemi",
      demoLink: "",
    },
    {
      id: 8,
      category: "data",
      imgPath: test,
      titleTr: "Görüntü İşleme",
      titleEn: "Digital Image Processing Suite",
      descTr:
        "Python kullanarak görüntü işleme alanında histogram eşitleme, RGB kontrolü ve kontrast ayarlama uygulaması.",
      descEn:
        "Implemented histogram equalization, RGB channel manipulation, and contrast enhancement tools using Python.",
      tags: ["Python", "OpenCV", "NumPy"],
      ghLink: "https://github.com/kocmuhammet",
      demoLink: "",
    },
  ];

  const categories = [
    { key: "all", labelTr: "Tümü", labelEn: "All" },
    { key: "ai", labelTr: "Yapay Zeka & Otomasyon", labelEn: "AI & Automation" },
    { key: "data", labelTr: "Veri & Optimizasyon", labelEn: "Data & Optimization" },
    { key: "mobile", labelTr: "Mobil (Flutter)", labelEn: "Mobile (Flutter)" },
    { key: "web", labelTr: "Web", labelEn: "Web" },
    { key: "desktop", labelTr: "Masaüstü & Sistem", labelEn: "Desktop & Systems" },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          {lang === "tr" ? (
            <>
              Son <strong className="purple">Çalışmalarım</strong>
            </>
          ) : (
            <>
              My Recent <strong className="purple">Works</strong>
            </>
          )}
        </h1>
        <p style={{ color: "#CBD5E1" }}>
          {lang === "tr"
            ? "Üzerinde çalıştığım seçili projeler"
            : "Selected software projects I have built"}
        </p>

        {/* Kategori Filtre Sekmeleri */}
        <div className="project-filter-bar mb-4 mt-3">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`project-filter-btn ${
                selectedCategory === cat.key ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(cat.key)}
            >
              {lang === "tr" ? cat.labelTr : cat.labelEn}
            </button>
          ))}
        </div>

        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          {filteredProjects.map((project) => (
            <Col lg={4} md={6} xs={12} className="project-card" key={project.id}>
              <ProjectCard
                imgPath={project.imgPath}
                isBlog={false}
                title={lang === "tr" ? project.titleTr : project.titleEn}
                description={lang === "tr" ? project.descTr : project.descEn}
                tags={project.tags}
                caseStudy={
                  lang === "tr" ? project.caseStudyTr : project.caseStudyEn
                }
                ghLink={project.ghLink}
                demoLink={project.demoLink}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;