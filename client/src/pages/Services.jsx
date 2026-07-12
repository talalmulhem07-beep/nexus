import { ClipboardList, Construction, Package, Route } from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";

const serviceIcons = [Construction, Package, Route, ClipboardList];

function Services({ onNavigate, translations }) {
  const t = translations.services;

  return (
    <>
      <PageHeader onNavigate={onNavigate} page="services" translations={translations} />
      <section className="content-section page-section">
      <div className="section-inner">
        <div className="page-heading" data-reveal>
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </div>

        <div className="service-grid">
          {t.items.map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <article
                className="service-card"
                key={service.title}
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
              >
                <Icon size={28} />
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
    </>
  );
}

export default Services;

