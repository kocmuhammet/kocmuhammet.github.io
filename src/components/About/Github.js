import React from "react";
import GitHubCalendar from "react-github-calendar";
import { Row } from "react-bootstrap";
import { useLanguage } from "../../LanguageContext";

function Github() {
  const { lang } = useLanguage();

  return (
    <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
      <h1 className="project-heading" style={{ paddingBottom: "20px" }}>
        {lang === "tr" ? (
          <>
            Kod <strong className="purple">Yazdığım Günler</strong>
          </>
        ) : (
          <>
            Days I <strong className="purple">Code</strong>
          </>
        )}
      </h1>

      <div className="github-calendar-container">
        <GitHubCalendar
          username="kocmuhammet"
          blockSize={15}
          blockMargin={5}
          colorScheme="dark"
          fontSize={16}
          labels={
            lang === "tr"
              ? {
                  totalCount: "Son 1 yılda {{count}} katkı",
                  legend: {
                    less: "Az",
                    more: "Çok",
                  },
                }
              : {
                  totalCount: "{{count}} contributions in the last year",
                  legend: {
                    less: "Less",
                    more: "More",
                  },
                }
          }
        />
      </div>
    </Row>
  );
}

export default Github;