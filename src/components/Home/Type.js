import React from "react";
import Typewriter from "typewriter-effect";
import { useLanguage } from "../../LanguageContext";

function Type() {
  const { lang } = useLanguage();

  return (
    <Typewriter
      key={lang}
      options={{
        strings:
          lang === "tr"
            ? [
                "Bilişim Sistemleri Mühendisi Adayıyım.",
                "Backend & Full-Stack Geliştiriciyim.",
                "C# & Python Yazılım Geliştiriciyim.",
                "Mobil Uygulama Geliştiriciyim (Flutter).",
              ]
            : [
                "Information Systems Engineer Candidate.",
                "Backend & Full-Stack Developer.",
                "C# & Python Software Developer.",
                "Cross-Platform Mobile Developer (Flutter).",
              ],
        autoStart: true,
        loop: true,
        deleteSpeed: 45,
      }}
    />
  );
}

export default Type;