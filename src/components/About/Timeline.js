import React from "react";
import { Row, Col } from "react-bootstrap";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { useLanguage } from "../../LanguageContext";

function Timeline() {
  const { lang } = useLanguage();

  const items = [
    {
      type: "work",
      dateTr: "Temmuz 2026 – Eylül 2026",
      dateEn: "July 2026 – September 2026",
      titleTr: "Yazılım Ar-Ge Stajyeri",
      titleEn: "Software R&D Intern",
      org: "CallMetric AI (Düzce / Hibrit)",
      descTr:
        "C# backend kod incelemeleri (code review), KVKK uyumlu veri maskeleme (pseudonymization) ve payload yapılandırması ile kalite güvence (QA) test senaryolarının oluşturulması süreçlerinde görev aldım.",
      descEn:
        "Conducted C# backend code reviews, implemented KVKK-compliant data masking and payload structuring, and designed QA test scenarios.",
    },
    {
      type: "edu",
      dateTr: "2022 – Devam Ediyor",
      dateEn: "2022 – Present",
      titleTr: "Bilişim Sistemleri Mühendisliği (Lisans)",
      titleEn: "B.Sc. in Information Systems Engineering",
      org: "Muğla Sıtkı Koçman Üniversitesi",
      descTr:
        "Veri yapıları, algoritmalar, nesne yönelimli programlama, veritabanı yönetim sistemleri, algılayıcı ağlar ve sezgisel optimizasyon teknikleri üzerine kapsamlı mühendislik eğitimi.",
      descEn:
        "Comprehensive engineering coursework covering data structures, algorithms, OOP, database management systems, sensor networks, and metaheuristic optimization.",
    },
    {
      type: "work",
      dateTr: "2024",
      dateEn: "2024",
      titleTr: "Sistem Uzmanı Stajyeri",
      titleEn: "Systems Specialist Intern",
      org: "İstanbul Üniversitesi AUZEF (İstanbul)",
      descTr:
        "Sanal makineler, sunucular ve kurumsal bilgisayarların kurulumu, yönetici yetkilendirme süreçleri ve anlık bildirim sistemlerinin entegrasyonu üzerinde çalıştım.",
      descEn:
        "Managed virtual machines, servers, and institutional systems, handled admin authorization workflows, and integrated instant notification systems.",
    },
    {
      type: "work",
      dateTr: "2024",
      dateEn: "2024",
      titleTr: "Yazılım Stajyeri",
      titleEn: "Software Engineering Intern",
      org: "VBT Yazılım A.Ş. (İstanbul)",
      descTr:
        "Kurumsal veritabanı mimarileri, web ve mobil uygulama geliştirme, ağ altyapısı ve modern programlama dilleri üzerine uygulamalı yazılım geliştirme stajı.",
      descEn:
        "Hands-on enterprise software internship focusing on databases, web and mobile application development, network infrastructure, and modern programming languages.",
    },
    {
      type: "edu",
      dateTr: "2016 – 2020",
      dateEn: "2016 – 2020",
      titleTr: "Bilişim Teknolojileri Bölümü",
      titleEn: "Information Technologies Department",
      org: "Bostaniçi Mesleki ve Teknik Anadolu Lisesi & VASKİ Bilgi İşlem Stajı",
      descTr:
        "Yazılım geliştirme temelleri, donanım/ağ yönetimi ve VASKİ Bilgi İşlem Dairesi bünyesinde teknik servis staj deneyimi.",
      descEn:
        "Foundational software development, hardware/network administration, and IT technical support internship at VASKİ IT Department.",
    },
  ];

  return (
    <div className="timeline-section-wrapper my-5">
      <h1 className="project-heading mb-4">
        {lang === "tr" ? (
          <>
            Deneyim & <strong className="purple">Eğitim Geçmişim</strong>
          </>
        ) : (
          <>
            Experience & <strong className="purple">Education</strong>
          </>
        )}
      </h1>

      <Row className="justify-content-center">
        <Col lg={9} md={11}>
          <div className="obsidian-timeline">
            {items.map((item, idx) => (
              <div className="obsidian-timeline-item" key={idx}>
                <div className="obsidian-timeline-dot">
                  {item.type === "work" ? <FaBriefcase /> : <FaGraduationCap />}
                </div>
                <div className="obsidian-timeline-card">
                  <span className="obsidian-timeline-date">
                    {lang === "tr" ? item.dateTr : item.dateEn}
                  </span>
                  <h4 className="obsidian-timeline-title">
                    {lang === "tr" ? item.titleTr : item.titleEn}
                  </h4>
                  <div className="obsidian-timeline-org">{item.org}</div>
                  <p className="obsidian-timeline-desc">
                    {lang === "tr" ? item.descTr : item.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Col>
      </Row>
    </div>
  );
}

export default Timeline;