import { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HardHat,
  PackageCheck,
  PhoneCall,
  PencilRuler,
  Truck
} from "lucide-react";

const stepIcons = [PhoneCall, PencilRuler, Truck];

function Home({ onNavigate, translations }) {
  const t = translations.home;
  const hw = t.howItWorks;
  const faq = t.faq;
  const [openFaq, setOpenFaq] = useState(0);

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

      <section className="content-section how-section">
        <div className="section-inner">
          <div className="section-head" data-reveal>
            <span className="eyebrow">{hw.eyebrow}</span>
            <h2>{hw.title}</h2>
          </div>
          <div className="steps-grid">
            {hw.steps.map((step, index) => {
              const Icon = stepIcons[index];
              return (
                <div
                  className="step-card"
                  key={step.title}
                  data-reveal
                  style={{ transitionDelay: `${index * 110}ms` }}
                >
                  <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="step-icon">
                    <Icon size={26} />
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="content-section faq-section">
        <div className="section-inner faq-inner">
          <div className="section-head" data-reveal>
            <span className="eyebrow">{faq.eyebrow}</span>
            <h2>{faq.title}</h2>
          </div>
          <div className="faq-list">
            {faq.items.map((item, index) => {
              const open = openFaq === index;
              return (
                <div
                  className={`faq-item ${open ? "is-open" : ""}`}
                  key={item.q}
                  data-reveal
                  style={{ transitionDelay: `${index * 70}ms` }}
                >
                  <button
                    aria-expanded={open}
                    className="faq-question"
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown className="faq-chevron" size={20} />
                  </button>
                  <div className="faq-answer">
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
