import { ArrowRight, CheckCircle2, HardHat, PackageCheck } from "lucide-react";

function Home({ onNavigate, translations }) {
  const t = translations.home;

  return (
    <>
      <section className="hero-section">
        <div className="section-inner hero-content">
          <div className="hero-copy">
            <span className="eyebrow">{t.eyebrow}</span>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
            <div className="hero-actions">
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
          {t.stats.map((stat) => (
            <div className="stat-item" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-inner split-layout">
          <div>
            <span className="eyebrow">{t.highlightsTitle}</span>
            <h2>{translations.services.title}</h2>
            <p>{translations.services.intro}</p>
          </div>
          <div className="feature-list">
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
