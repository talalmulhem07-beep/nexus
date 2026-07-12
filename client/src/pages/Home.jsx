import { ArrowRight, CheckCircle2, HardHat, PackageCheck } from "lucide-react";

function Home({ onNavigate, translations }) {
  const t = translations.home;

  return (
    <>
      <section className="hero-section">
        <div className="section-inner hero-content">
          <div className="hero-copy">
            <span className="eyebrow" data-reveal>{t.eyebrow}</span>
            <h1 data-reveal style={{ transitionDelay: "90ms" }}>{t.title}</h1>
            <p data-reveal style={{ transitionDelay: "180ms" }}>{t.subtitle}</p>
            <div className="hero-actions" data-reveal style={{ transitionDelay: "270ms" }}>
              <button className="primary-button" type="button" onClick={() => onNavigate("contact")}>
                {translations.actions.getQuote}
                <ArrowRight size={19} />
              </button>
              <button className="secondary-button" type="button" onClick={() => onNavigate("services")}>
                {translations.actions.exploreServices}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="stats-band">
        <div className="section-inner stats-grid">
          {t.stats.map((stat, index) => (
            <div
              className="stat-item"
              key={stat.label}
              data-reveal
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-inner split-layout">
          <div data-reveal>
            <span className="eyebrow">{t.highlightsTitle}</span>
            <h2>{translations.services.title}</h2>
            <p>{translations.services.intro}</p>
          </div>
          <div className="feature-list" data-reveal style={{ transitionDelay: "120ms" }}>
            {t.highlights.map((item, index) => (
              <div className="feature-row" key={item}>
                {index === 1 ? <PackageCheck size={23} /> : index === 2 ? <HardHat size={23} /> : <CheckCircle2 size={23} />}
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
