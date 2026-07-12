import { ShieldCheck, Target, UsersRound } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";

function About({ onNavigate, translations }) {
  const t = translations.about;

  return (
    <>
      <PageHeader onNavigate={onNavigate} page="about" translations={translations} />
      <section className="content-section page-section">
      <div className="section-inner">
        <div className="page-heading" data-reveal>
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>

        <div className="split-layout align-start">
          <div className="mission-panel" data-reveal>
            <Target size={28} />
            <h2>{t.missionTitle}</h2>
            <p>{t.mission}</p>
          </div>
          <div className="value-list" data-reveal style={{ transitionDelay: "120ms" }}>
            <h2>{t.valuesTitle}</h2>
            {t.values.map((value, index) => (
              <div className="feature-row" key={value}>
                {index % 2 === 0 ? <ShieldCheck size={22} /> : <UsersRound size={22} />}
                <span>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  );
}

export default About;

