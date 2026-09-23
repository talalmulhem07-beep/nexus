import { useEffect, useState } from "react";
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
const visitorNumberStorageKey = "nexus-homepage-visitor-number";
const localVisitorCountStorageKey = "nexus-homepage-local-visitor-count";

function getStoredVisitorNumber() {
  try {
    const savedNumber = Number.parseInt(
      window.localStorage.getItem(visitorNumberStorageKey) || "0",
      10
    );

    return Number.isFinite(savedNumber) && savedNumber > 0 ? savedNumber : 0;
  } catch {
    return 0;
  }
}

function saveVisitorNumber(visitorNumber) {
  try {
    window.localStorage.setItem(visitorNumberStorageKey, String(visitorNumber));
  } catch {
    // Local storage can be unavailable in private browsing or restricted modes.
  }
}

function getLocalFallbackVisitorNumber() {
  try {
    const savedCount = Number.parseInt(
      window.localStorage.getItem(localVisitorCountStorageKey) || "0",
      10
    );
    const nextCount = Number.isFinite(savedCount) ? savedCount + 1 : 1;
    window.localStorage.setItem(localVisitorCountStorageKey, String(nextCount));
    return nextCount;
  } catch {
    return 1;
  }
}

async function getNextVisitorNumber() {
  const storedVisitorNumber = getStoredVisitorNumber();

  if (storedVisitorNumber) {
    return storedVisitorNumber;
  }

  try {
    const response = await fetch("/.netlify/functions/visit-counter", {
      method: "POST"
    });

    if (!response.ok) {
      throw new Error("Visitor counter unavailable");
    }

    const data = await response.json();
    const visitorNumber = Number(data.count);

    if (Number.isFinite(visitorNumber) && visitorNumber > 0) {
      saveVisitorNumber(visitorNumber);
      return visitorNumber;
    }
  } catch {
    const visitorNumber = getLocalFallbackVisitorNumber();
    saveVisitorNumber(visitorNumber);
    return visitorNumber;
  }

  return 1;
}

function AnimatedNumber({ prefix = "", suffix = "", target }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const shouldReduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (shouldReduceMotion) {
      setValue(target);
      return undefined;
    }

    let frameId = 0;
    const duration = 1200;
    const startedAt = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * easedProgress));

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    frameId = window.requestAnimationFrame(animate);

    return () => window.cancelAnimationFrame(frameId);
  }, [target]);

  return (
    <>
      {prefix}
      {value}
      {suffix}
    </>
  );
}

function Home({ onNavigate, translations }) {
  const t = translations.home;
  const hw = t.howItWorks;
  const faq = t.faq;
  const [openFaq, setOpenFaq] = useState(0);
  const [visitorNumber, setVisitorNumber] = useState(0);

  useEffect(() => {
    let isActive = true;

    getNextVisitorNumber().then((nextVisitorNumber) => {
      if (isActive) {
        setVisitorNumber(nextVisitorNumber);
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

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
              <strong>
                <AnimatedNumber
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  target={stat.target}
                />
              </strong>
              <span>{stat.label}</span>
            </div>
          ))}
          <div
            className="stat-item visitor-stat"
            data-reveal
            style={{ transitionDelay: `${t.stats.length * 100}ms` }}
          >
            <strong>
              <AnimatedNumber prefix="#" target={visitorNumber} />
            </strong>
            <span>{t.visitorCounter.label}</span>
          </div>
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
