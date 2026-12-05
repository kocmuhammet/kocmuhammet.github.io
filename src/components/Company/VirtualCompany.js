import React, { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../../firebaseCompany";
import { Container, Row, Col, Badge } from "react-bootstrap";
import {
  FaCrown,
  FaServer,
  FaEnvelopeOpenText,
  FaCode,
  FaShoppingBag,
  FaChartLine,
  FaShieldAlt,
  FaPlay,
  FaCheckCircle,
  FaTerminal,
  FaBolt,
} from "react-icons/fa";
import { useLanguage } from "../../LanguageContext";
import "./VirtualCompany.css";

function VirtualCompany() {
  const { lang } = useLanguage();
  const isTr = lang === "tr";

  const [isSimulating, setIsSimulating] = useState(false);
  const [isLiveConnected, setIsLiveConnected] = useState(false);
  const [activeAgent, setActiveAgent] = useState(null);
  const [metrics, setMetrics] = useState({
    portfolioPing: "38 ms",
    seripazarPing: "54 ms",
    nexusPing: "112 ms",
    unreadMails: 4,
    draftsCreated: 2,
    activeProducts: 12,
    kvkkScore: "%100",
    lastSync: isTr ? "Az önce" : "Just now",
  });

  const [logs, setLogs] = useState([
    {
      time: "08:30:00",
      agent: "[CEO-ORCHESTRATOR]",
      msg: isTr
        ? "Gece sessiz modu (00:00–08:30) tamamlandı. 6 departmanın sabah brifingi Telegram'a iletildi."
        : "Night quiet mode (00:00–08:30) completed. Morning briefing from 6 departments sent to Telegram.",
    },
    {
      time: "08:30:04",
      agent: "[DEVOPS-DEPT]",
      msg: isTr
        ? "kocmuhammet.github.io (38ms), seripazar.vercel.app (54ms) ve nexuskds (112ms) aktif."
        : "kocmuhammet.github.io (38ms), seripazar.vercel.app (54ms), and nexuskds (112ms) online.",
    },
    {
      time: "08:30:08",
      agent: "[COMMS-CRM]",
      msg: isTr
        ? "Gmail IMAP taraması tamamlandı. 2 iş/proje maili için Gmail Taslaklar'a yanıt kaydedildi."
        : "Gmail IMAP scan completed. Reply drafts saved to Gmail Drafts for 2 priority inquiries.",
    },
    {
      time: "08:30:12",
      agent: "[SEC-KVKK]",
      msg: isTr
        ? "Token ve gizli anahtar sızıntı taraması temiz. Chat ID yetkilendirme duvarı aktif."
        : "Secret & API key leak scan clean. Chat ID authorization firewall active.",
    },
  ]);

  // Firebase Firestore Canlı Telemetri Dinleyicisi (sanal_sirket.py ile senkronize)
  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, "virtual_company", "live_status"),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setIsLiveConnected(true);

          if (data.activeAgent !== undefined) {
            setActiveAgent(data.activeAgent);
          }

          if (data.metrics || data.lastSync) {
            setMetrics((prev) => ({
              ...prev,
              ...(data.metrics || {}),
              lastSync: data.lastSync || prev.lastSync,
            }));
          }

          if (Array.isArray(data.logs) && data.logs.length > 0) {
            setLogs(data.logs.slice(-18).reverse());
          }
        }
      },
      (err) => {
        setIsLiveConnected(false);
        console.warn("Firestore telemetri beklemede (Simülasyon modu aktif):", err.message);
      }
    );

    return () => unsub();
  }, []);

  const appendLog = (agent, msg) => {
    const now = new Date().toLocaleTimeString("tr-TR", { hour12: false });
    setLogs((prev) => [{ time: now, agent, msg }, ...prev.slice(0, 17)]);
  };

  const triggerSingleDepartment = (deptKey) => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveAgent("ceo");

    const deptActions = {
      devops: {
        tag: "[DEVOPS-DEPT]",
        start: isTr
          ? "CEO -> Web Operasyon: Canlı projeler için HTTP/SSL sağlık kontrolü başlatıldı."
          : "CEO -> DevOps: HTTP/SSL health check initiated for live web apps.",
        done: () => {
          const p1 = Math.floor(32 + Math.random() * 20);
          const p2 = Math.floor(45 + Math.random() * 25);
          setMetrics((m) => ({
            ...m,
            portfolioPing: `${p1} ms`,
            seripazarPing: `${p2} ms`,
          }));
          return isTr
            ? `Tüm canlı servisler 200 OK döndü (Portföy: ${p1}ms, SeriPazar: ${p2}ms).`
            : `All live services returned 200 OK (Portfolio: ${p1}ms, SeriPazar: ${p2}ms).`;
        },
      },
      comms: {
        tag: "[COMMS-CRM]",
        start: isTr
          ? "CEO -> İletişim: Okunmamış mailler BODY.PEEK ile analiz ediliyor..."
          : "CEO -> Comms: Analyzing unread emails with BODY.PEEK...",
        done: () => {
          setMetrics((m) => ({
            ...m,
            draftsCreated: m.draftsCreated + 1,
          }));
          return isTr
            ? "Öncelikli mesaj tespit edildi -> '[Gmail]/Drafts' klasörüne yanıt taslağı eklendi."
            : "Priority email detected -> Reply draft appended to '[Gmail]/Drafts'.";
        },
      },
      rnd: {
        tag: "[R&D-ENG]",
        start: isTr
          ? "CEO -> Yazılım Ar-Ge: Isıl Konfor (ASHRAE 55) ve Open-Meteo API şemaları doğrulanıyor..."
          : "CEO -> R&D Eng: Validating Thermal Comfort (ASHRAE 55) & Open-Meteo API schemas...",
        done: () =>
          isTr
            ? "Flutter sensör katmanı ve API veri akışı testleri %100 başarıyla tamamlandı."
            : "Flutter sensor layer and API data pipeline tests passed 100%.",
      },
      ecommerce: {
        tag: "[ECOMM-OPS]",
        start: isTr
          ? "CEO -> E-Ticaret: SeriPazar vitrin stokları ve WhatsApp sipariş bağlantıları kontrol ediliyor..."
          : "CEO -> E-Commerce: Checking SeriPazar catalog items & WhatsApp checkout links...",
        done: () =>
          isTr
            ? "12 aktif ürün listesi güncel, kategori filtreleri ve hızlı sipariş akışı sorunsuz."
            : "12 active listings verified; category filters and quick-order flow operational.",
      },
      analytics: {
        tag: "[KDS-ANALYTICS]",
        start: isTr
          ? "CEO -> Karar Destek: Nexus KDS (AHP / TOPSIS / TSP) ve vardiya metrikleri derleniyor..."
          : "CEO -> Analytics: Compiling Nexus DSS (AHP / TOPSIS / TSP) & shift metrics...",
        done: () =>
          isTr
            ? "Rota optimizasyon matrisleri ve günlük operasyonel performans özeti güncellendi."
            : "Route optimization matrices and daily operational KPI summary updated.",
      },
      security: {
        tag: "[SEC-KVKK]",
        start: isTr
          ? "CEO -> Siber Güvenlik: .env izolasyonu, Chat ID ve KVKK veri maskeleme kuralları denetleniyor..."
          : "CEO -> Security: Auditing .env isolation, Chat ID, and KVKK pseudonymization rules...",
        done: () =>
          isTr
            ? "Güvenlik denetimi tamamlandı: Sıfır açık anahtar, KVKK maskeleme %100 uyumlu."
            : "Security audit passed: Zero exposed keys, KVKK masking 100% compliant.",
      },
    };

    const selected = deptActions[deptKey];
    appendLog("[CEO-ORCHESTRATOR]", selected.start);

    setTimeout(() => {
      setActiveAgent(deptKey);
    }, 900);

    setTimeout(() => {
      const resultMsg = selected.done();
      appendLog(selected.tag, resultMsg);
      setMetrics((m) => ({
        ...m,
        lastSync: new Date().toLocaleTimeString("tr-TR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      }));
    }, 2400);

    setTimeout(() => {
      setActiveAgent(null);
      setIsSimulating(false);
    }, 3400);
  };

  const runFullCompanyShift = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setActiveAgent("ceo");
    appendLog(
      "[CEO-ORCHESTRATOR]",
      isTr
        ? "Telegram '/tam_rapor' emri alındı. 6 departmanın tamamına eşzamanlı vardiya başlatılıyor..."
        : "Received '/tam_rapor' via Telegram. Initiating full shift across all 6 departments..."
    );

    const sequence = [
      {
        delay: 1200,
        agent: "devops",
        tag: "[DEVOPS-DEPT]",
        msg: isTr
          ? "Web siteleri (Portföy, SeriPazar, Nexus KDS) HTTP 200 doğrulandı."
          : "Websites (Portfolio, SeriPazar, Nexus KDS) verified HTTP 200.",
      },
      {
        delay: 2500,
        agent: "comms",
        tag: "[COMMS-CRM]",
        msg: isTr
          ? "Gelen kutusu tarandı; önemli mesaja Gmail Taslaklar'da yanıt oluşturuldu."
          : "Inbox scanned; reply draft generated in Gmail Drafts for priority mail.",
      },
      {
        delay: 3800,
        agent: "rnd",
        tag: "[R&D-ENG]",
        msg: isTr
          ? "Isıl Konfor ve React portföy modüllerinin derleme sağlığı onaylandı."
          : "Build health verified for Thermal Comfort and React portfolio modules.",
      },
      {
        delay: 5100,
        agent: "ecommerce",
        tag: "[ECOMM-OPS]",
        msg: isTr
          ? "SeriPazar vitrin ve yüz yüze teslimat akışı kontrol edildi."
          : "SeriPazar storefront and peer-to-peer delivery flow checked.",
      },
      {
        delay: 6400,
        agent: "analytics",
        tag: "[KDS-ANALYTICS]",
        msg: isTr
          ? "Nexus KDS çok kriterli karar destek metrikleri sabah brifingine işlendi."
          : "Nexus DSS multi-criteria metrics compiled into morning briefing.",
      },
      {
        delay: 7700,
        agent: "security",
        tag: "[SEC-KVKK]",
        msg: isTr
          ? "KVKK veri gizliliği ve Telegram Chat ID güvenlik duvarı doğrulandı."
          : "KVKK data privacy and Telegram Chat ID firewall verified.",
      },
    ];

    sequence.forEach((step) => {
      setTimeout(() => {
        setActiveAgent(step.agent);
        appendLog(step.tag, step.msg);
      }, step.delay);
    });

    setTimeout(() => {
      setActiveAgent("ceo");
      setMetrics((m) => ({
        ...m,
        draftsCreated: m.draftsCreated + 1,
        lastSync: new Date().toLocaleTimeString("tr-TR", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      }));
      appendLog(
        "[CEO-ORCHESTRATOR]",
        isTr
          ? "Tüm departman raporları birleştirildi ve Telegram Bot API üzerinden yöneticiye iletildi."
          : "All department reports aggregated and pushed to manager via Telegram Bot API."
      );
    }, 9000);

    setTimeout(() => {
      setActiveAgent(null);
      setIsSimulating(false);
    }, 10200);
  };

  return (
    <Container fluid className="company-section">
      <Container>
        {/* Üst Başlık ve Ana Kontrol */}
        <div className="text-center mb-3">
          <div className="company-header-badge">
            <span className="status-dot online"></span>
            <span>
              {isLiveConnected
                ? isTr
                  ? "Firebase Canlı Telemetri Bağlı • CEO + 6 Departman"
                  : "Firebase Live Telemetry Connected • CEO + 6 Depts"
                : isTr
                ? "CEO + 6 Otonom Departman • 7/24 Aktif Mimari"
                : "CEO + 6 Autonomous Departments • 24/7 Architecture"}
            </span>
          </div>

          <h1 className="project-heading">
            {isTr ? (
              <>
                Sanal <strong className="purple">Yapay Zeka Şirketim</strong>
              </>
            ) : (
              <>
                My Virtual <strong className="purple">AI Company</strong>
              </>
            )}
          </h1>

          <p
            style={{
              color: "#94a3b8",
              maxWidth: "740px",
              margin: "0 auto 18px auto",
              fontSize: "0.96rem",
            }}
          >
            {isTr
              ? "Web sitelerimi, e-posta trafiğimi, Ar-Ge projelerimi, e-ticaret operasyonumu ve veri güvenliğimi 7/24 yöneten; Telegram komuta merkeziyle uzaktan emir verebildiğim çoklu ajan organizasyonu."
              : "A multi-agent organization managing my websites, inbox, R&D projects, e-commerce operations, and security 24/7 via Telegram command center."}
          </p>

          <button
            className="sim-btn"
            onClick={runFullCompanyShift}
            disabled={isSimulating}
          >
            <FaPlay className="me-2" />
            {isSimulating
              ? isTr
                ? "Tüm Departmanlar Vardiya Yürütüyor..."
                : "All Departments Running Shift..."
              : isTr
              ? "Tam Şirket Vardiyası Başlat (6 Departman)"
              : "Run Full Company Shift (6 Departments)"}
          </button>
        </div>

        {/* TEPE DÜĞÜM: CEO & GENEL KOORDİNATÖR */}
        <Row className="justify-content-center mt-3">
          <Col lg={9} md={11}>
            <div
              className={`dept-card ceo-card ${
                activeAgent === "ceo" ? "active-working" : ""
              }`}
            >
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2 flex-wrap gap-2">
                  <div className="d-flex align-items-center gap-3">
                    <div className="dept-icon-box">
                      <FaCrown />
                    </div>
                    <div>
                      <h4 className="mb-0 fw-bold" style={{ fontSize: "1.2rem" }}>
                        {isTr
                          ? "CEO & Genel Koordinatör (Orkestratör)"
                          : "CEO & Chief Coordinator (Orchestrator)"}
                      </h4>
                      <small style={{ color: "#38bdf8" }}>
                        Gemini 3.5 Flash-Lite • Multi-Agent Router • Telegram Command Bridge
                      </small>
                    </div>
                  </div>
                  <Badge
                    bg={activeAgent === "ceo" ? "warning" : "info"}
                    text="dark"
                    className="ceo-status-pill"
                  >
                    {activeAgent === "ceo"
                      ? isTr
                        ? "Emir Dağıtıyor..."
                        : "Dispatching..."
                      : isTr
                      ? "Komuta Merkezinde"
                      : "Active Command"}
                  </Badge>
                </div>

                <p style={{ fontSize: "0.9rem", color: "#cbd5e1", marginBottom: "10px" }}>
                  {isTr
                    ? "Muhammet Koç'tan Telegram üzerinden gelen komutları (/durum, /mail_tara, /gorev_ver) analiz ederek ilgili departmanlara iş bölümü yapar. Gece 00:00–08:30 arasında sessiz moda geçerek acil alarmlar dışındaki tüm raporları sabah 08:30 yönetici brifinginde birleştirir."
                    : "Analyzes commands from Muhammet Koç via Telegram (/durum, /mail_tara, /gorev_ver) and delegates tasks across departments. Buffers reports during 00:00–08:30 quiet hours into the 08:30 AM executive briefing."}
                </p>
              </div>

              <div
                className="d-flex flex-wrap justify-content-between gap-2 pt-2 mt-1"
                style={{
                  borderTop: "1px solid rgba(255,255,255,0.08)",
                  fontSize: "0.82rem",
                  color: "#94a3b8",
                }}
              >
                <span>
                  <FaCheckCircle className="me-1 text-success" />
                  {isTr ? "Bağlı Departman: 6" : "Connected Depts: 6"}
                </span>
                <span>
                  <FaShieldAlt className="me-1 text-info" />
                  {isTr ? "Sessiz Mod: 00:00–08:30" : "Quiet Hours: 00:00–08:30"}
                </span>
                <span>
                  {isTr ? "Son Senkronizasyon:" : "Last Sync:"}{" "}
                  <strong className="text-light">{metrics.lastSync}</strong>
                </span>
              </div>
            </div>
          </Col>
        </Row>

        {/* Organizasyon Ağacı Akış Çizgisi */}
        <div className="org-connector">
          <div className={`org-vertical-line ${isSimulating ? "flowing" : ""}`}></div>
          <div className="org-horizontal-bar"></div>
        </div>

        {/* 6 DEPARTMAN IZGARASI (3x2) */}
        <Row className="g-4">
          {/* 1. Web Operasyon & DevOps */}
          <Col lg={4} md={6}>
            <div
              className={`dept-card ${
                activeAgent === "devops" ? "active-working" : ""
              }`}
            >
              <div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="dept-icon-box">
                    <FaServer />
                  </div>
                  <span className="d-flex align-items-center gap-2 small">
                    <span
                      className={`status-dot ${
                        activeAgent === "devops" ? "working" : "online"
                      }`}
                    ></span>
                    {activeAgent === "devops"
                      ? isTr
                        ? "Tarıyor..."
                        : "Scanning..."
                      : isTr
                      ? "Aktif"
                      : "Online"}
                  </span>
                </div>
                <h5 className="fw-bold">
                  {isTr
                    ? "1. Web Operasyon & DevOps"
                    : "1. Web Operations & DevOps"}
                </h5>
                <p style={{ fontSize: "0.86rem", color: "#94a3b8" }}>
                  {isTr
                    ? "Canlı web uygulamalarının HTTP 200 sağlığını, SSL sertifikalarını ve tepki sürelerini 7/24 izler; kesinti anında acil Telegram alarmı basar."
                    : "Monitors HTTP 200 health, SSL, and latency of live web apps 24/7; triggers instant Telegram alerts on downtime."}
                </p>
              </div>

              <div>
                <div className="dept-metric-box">
                  <div className="d-flex justify-content-between mb-1">
                    <span>kocmuhammet.github.io</span>
                    <span className="text-success fw-bold">
                      {metrics.portfolioPing}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span>seripazar.vercel.app</span>
                    <span className="text-success fw-bold">
                      {metrics.seripazarPing}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>nexuskds.streamlit.app</span>
                    <span className="text-info fw-bold">
                      {metrics.nexusPing}
                    </span>
                  </div>
                </div>
                <div className="mt-3 text-end">
                  <button
                    className="dept-trigger-btn"
                    onClick={() => triggerSingleDepartment("devops")}
                    disabled={isSimulating}
                  >
                    <FaBolt className="me-1" />
                    {isTr ? "Departmanı Tetikle" : "Trigger Dept"}
                  </button>
                </div>
              </div>
            </div>
          </Col>

          {/* 2. İletişim & CRM Departmanı */}
          <Col lg={4} md={6}>
            <div
              className={`dept-card ${
                activeAgent === "comms" ? "active-working" : ""
              }`}
            >
              <div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="dept-icon-box">
                    <FaEnvelopeOpenText />
                  </div>
                  <span className="d-flex align-items-center gap-2 small">
                    <span
                      className={`status-dot ${
                        activeAgent === "comms" ? "working" : "online"
                      }`}
                    ></span>
                    {activeAgent === "comms"
                      ? isTr
                        ? "Analiz Ediyor..."
                        : "Analyzing..."
                      : isTr
                      ? "Aktif"
                      : "Online"}
                  </span>
                </div>
                <h5 className="fw-bold">
                  {isTr
                    ? "2. İletişim & CRM Yönetimi"
                    : "2. Communications & CRM"}
                </h5>
                <p style={{ fontSize: "0.86rem", color: "#94a3b8" }}>
                  {isTr
                    ? "Gmail gelen kutusunu okundu bilgisini bozmadan (BODY.PEEK) tarar; iş ve proje teklifleri için Gmail Taslaklar'a profesyonel yanıt kaydeder."
                    : "Scans Gmail inbox via BODY.PEEK without altering read flags; saves professional reply drafts to Gmail Drafts."}
                </p>
              </div>

              <div>
                <div className="dept-metric-box">
                  <div className="d-flex justify-content-between mb-1">
                    <span>
                      {isTr ? "Taranan Okunmamış:" : "Unread Scanned:"}
                    </span>
                    <span className="text-info fw-bold">
                      {metrics.unreadMails}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span>
                      {isTr ? "Oluşturulan Taslak:" : "Drafts Prepared:"}
                    </span>
                    <span className="text-warning fw-bold">
                      {metrics.draftsCreated}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>{isTr ? "Otomatik Gönderim:" : "Auto-Send:"}</span>
                    <span className="text-light">
                      {isTr ? "Kapalı (Onaylı)" : "Off (Draft Only)"}
                    </span>
                  </div>
                </div>
                <div className="mt-3 text-end">
                  <button
                    className="dept-trigger-btn"
                    onClick={() => triggerSingleDepartment("comms")}
                    disabled={isSimulating}
                  >
                    <FaBolt className="me-1" />
                    {isTr ? "Departmanı Tetikle" : "Trigger Dept"}
                  </button>
                </div>
              </div>
            </div>
          </Col>

          {/* 3. Yazılım Ar-Ge & Mühendislik */}
          <Col lg={4} md={6}>
            <div
              className={`dept-card ${
                activeAgent === "rnd" ? "active-working" : ""
              }`}
            >
              <div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="dept-icon-box">
                    <FaCode />
                  </div>
                  <span className="d-flex align-items-center gap-2 small">
                    <span
                      className={`status-dot ${
                        activeAgent === "rnd" ? "working" : "online"
                      }`}
                    ></span>
                    {activeAgent === "rnd"
                      ? isTr
                        ? "Test Ediyor..."
                        : "Testing..."
                      : isTr
                      ? "Aktif"
                      : "Online"}
                  </span>
                </div>
                <h5 className="fw-bold">
                  {isTr
                    ? "3. Yazılım Ar-Ge & Mühendislik"
                    : "3. Software R&D & Engineering"}
                </h5>
                <p style={{ fontSize: "0.86rem", color: "#94a3b8" }}>
                  {isTr
                    ? "Flutter (Isıl Konfor), React ve Python projelerindeki API uç noktalarını, ASHRAE 55 konfor algoritmalarını ve build durumlarını denetler."
                    : "Audits API endpoints, ASHRAE 55 comfort algorithms, and build health across Flutter, React, and Python repos."}
                </p>
              </div>

              <div>
                <div className="dept-metric-box">
                  <div className="d-flex justify-content-between mb-1">
                    <span>Isıl Konfor (Flutter):</span>
                    <span className="text-success fw-bold">ASHRAE 55 OK</span>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span>Open-Meteo API:</span>
                    <span className="text-info fw-bold">Keyless Active</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>GitHub Repos:</span>
                    <span className="text-light">Synced</span>
                  </div>
                </div>
                <div className="mt-3 text-end">
                  <button
                    className="dept-trigger-btn"
                    onClick={() => triggerSingleDepartment("rnd")}
                    disabled={isSimulating}
                  >
                    <FaBolt className="me-1" />
                    {isTr ? "Departmanı Tetikle" : "Trigger Dept"}
                  </button>
                </div>
              </div>
            </div>
          </Col>

          {/* 4. E-Ticaret & Operasyon (SeriPazar) */}
          <Col lg={4} md={6}>
            <div
              className={`dept-card ${
                activeAgent === "ecommerce" ? "active-working" : ""
              }`}
            >
              <div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="dept-icon-box">
                    <FaShoppingBag />
                  </div>
                  <span className="d-flex align-items-center gap-2 small">
                    <span
                      className={`status-dot ${
                        activeAgent === "ecommerce" ? "working" : "online"
                      }`}
                    ></span>
                    {activeAgent === "ecommerce"
                      ? isTr
                        ? "Kontrol Ediyor..."
                        : "Checking..."
                      : isTr
                      ? "Aktif"
                      : "Online"}
                  </span>
                </div>
                <h5 className="fw-bold">
                  {isTr
                    ? "4. E-Ticaret & Operasyon"
                    : "4. E-Commerce & Operations"}
                </h5>
                <p style={{ fontSize: "0.86rem", color: "#94a3b8" }}>
                  {isTr
                    ? "SeriPazar vitrinindeki ürün listelerini, fiyat güncellemelerini ve doğrudan WhatsApp sipariş yönlendirme bağlantılarını takip eder."
                    : "Tracks SeriPazar storefront listings, pricing updates, and direct WhatsApp order routing links."}
                </p>
              </div>

              <div>
                <div className="dept-metric-box">
                  <div className="d-flex justify-content-between mb-1">
                    <span>{isTr ? "Aktif İlan:" : "Active Listings:"}</span>
                    <span className="text-info fw-bold">
                      {metrics.activeProducts}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span>{isTr ? "Teslimat Modeli:" : "Fulfillment:"}</span>
                    <span className="text-success fw-bold">
                      {isTr ? "Yüz Yüze / P2P" : "In-Person / P2P"}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>WhatsApp API:</span>
                    <span className="text-light">Ready</span>
                  </div>
                </div>
                <div className="mt-3 text-end">
                  <button
                    className="dept-trigger-btn"
                    onClick={() => triggerSingleDepartment("ecommerce")}
                    disabled={isSimulating}
                  >
                    <FaBolt className="me-1" />
                    {isTr ? "Departmanı Tetikle" : "Trigger Dept"}
                  </button>
                </div>
              </div>
            </div>
          </Col>

          {/* 5. Karar Destek & Veri Analitiği (Nexus KDS) */}
          <Col lg={4} md={6}>
            <div
              className={`dept-card ${
                activeAgent === "analytics" ? "active-working" : ""
              }`}
            >
              <div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="dept-icon-box">
                    <FaChartLine />
                  </div>
                  <span className="d-flex align-items-center gap-2 small">
                    <span
                      className={`status-dot ${
                        activeAgent === "analytics" ? "working" : "online"
                      }`}
                    ></span>
                    {activeAgent === "analytics"
                      ? isTr
                        ? "Hesaplıyor..."
                        : "Computing..."
                      : isTr
                      ? "Aktif"
                      : "Online"}
                  </span>
                </div>
                <h5 className="fw-bold">
                  {isTr
                    ? "5. Karar Destek & Analitik"
                    : "5. Decision Support & Analytics"}
                </h5>
                <p style={{ fontSize: "0.86rem", color: "#94a3b8" }}>
                  {isTr
                    ? "Nexus KDS lojistik algoritmalarını (AHP, TOPSIS, TSP, K-Means) ve şirket vardiya verilerini işleyerek sabah 08:30 yönetici özetini üretir."
                    : "Processes Nexus DSS logistics algorithms (AHP, TOPSIS, TSP, K-Means) and shift telemetry into the 08:30 AM briefing."}
                </p>
              </div>

              <div>
                <div className="dept-metric-box">
                  <div className="d-flex justify-content-between mb-1">
                    <span>{isTr ? "Karar Modelleri:" : "DSS Models:"}</span>
                    <span className="text-info fw-bold">AHP • TOPSIS • TSP</span>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span>{isTr ? "Sabah Brifingi:" : "Morning Brief:"}</span>
                    <span className="text-warning fw-bold">08:30 (TRT)</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Log Retention:</span>
                    <span className="text-light">sirket_raporu.log</span>
                  </div>
                </div>
                <div className="mt-3 text-end">
                  <button
                    className="dept-trigger-btn"
                    onClick={() => triggerSingleDepartment("analytics")}
                    disabled={isSimulating}
                  >
                    <FaBolt className="me-1" />
                    {isTr ? "Departmanı Tetikle" : "Trigger Dept"}
                  </button>
                </div>
              </div>
            </div>
          </Col>

          {/* 6. Siber Güvenlik & KVKK Uyum */}
          <Col lg={4} md={6}>
            <div
              className={`dept-card ${
                activeAgent === "security" ? "active-working" : ""
              }`}
            >
              <div>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="dept-icon-box">
                    <FaShieldAlt />
                  </div>
                  <span className="d-flex align-items-center gap-2 small">
                    <span
                      className={`status-dot ${
                        activeAgent === "security" ? "working" : "online"
                      }`}
                    ></span>
                    {activeAgent === "security"
                      ? isTr
                        ? "Denetliyor..."
                        : "Auditing..."
                      : isTr
                      ? "Aktif"
                      : "Online"}
                  </span>
                </div>
                <h5 className="fw-bold">
                  {isTr
                    ? "6. Siber Güvenlik & KVKK"
                    : "6. Cybersecurity & Privacy"}
                </h5>
                <p style={{ fontSize: "0.86rem", color: "#94a3b8" }}>
                  {isTr
                    ? "API anahtarı izolasyonunu (.env), Telegram Chat ID kimlik doğrulamasını ve KVKK kişisel veri maskeleme kurallarını denetler."
                    : "Enforces API key isolation (.env), Telegram Chat ID authentication, and KVKK personal data pseudonymization."}
                </p>
              </div>

              <div>
                <div className="dept-metric-box">
                  <div className="d-flex justify-content-between mb-1">
                    <span>{isTr ? "KVKK Uyumu:" : "KVKK Compliance:"}</span>
                    <span className="text-success fw-bold">
                      {metrics.kvkkScore}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between mb-1">
                    <span>{isTr ? "Yetki Kontrolü:" : "Auth Guard:"}</span>
                    <span className="text-info fw-bold">Chat ID Locked</span>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span>Client Secret Exposure:</span>
                    <span className="text-success fw-bold">0 (Clean)</span>
                  </div>
                </div>
                <div className="mt-3 text-end">
                  <button
                    className="dept-trigger-btn"
                    onClick={() => triggerSingleDepartment("security")}
                    disabled={isSimulating}
                  >
                    <FaBolt className="me-1" />
                    {isTr ? "Departmanı Tetikle" : "Trigger Dept"}
                  </button>
                </div>
              </div>
            </div>
          </Col>
        </Row>

        {/* Canlı Sistem Günlüğü (Terminal) */}
        <div className="live-terminal">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span style={{ background: "#ef4444" }}></span>
              <span style={{ background: "#f59e0b" }}></span>
              <span style={{ background: "#10b981" }}></span>
            </div>
            <small style={{ color: "#94a3b8" }}>
              <FaTerminal className="me-2" />
              kocai_orchestrator.log — Multi-Department Telemetry
            </small>
            <small style={{ color: "#34d399" }}>
              {isLiveConnected ? "● FIRESTORE LIVE" : "● LIVE"}
            </small>
          </div>
          <div className="terminal-body">
            {logs.map((item, idx) => (
              <div key={idx} className="log-entry">
                <span className="log-time">[{item.time}]</span>
                <span className="log-agent">{item.agent}</span>
                <span className="log-msg">{item.msg}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Container>
  );
}

export default VirtualCompany;