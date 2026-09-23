import { Clock, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { socialLinks } from "../data/content.js";
import PageHeader from "../components/PageHeader.jsx";

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin
};

function Contact({ onNavigate, translations }) {
  const t = translations.contact;
  const phoneNumbers = t.info.phones || [t.info.phone];

  const methods = [
    {
      key: "location",
      Icon: MapPin,
      label: t.methods.location,
      value: t.info.location,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        t.info.location
      )}`,
      external: true
    },
    {
      key: "email",
      Icon: Mail,
      label: t.methods.email,
      value: t.info.email,
      href: `mailto:${t.info.email}`,
      external: false
    },
    {
      key: "phone",
      Icon: Phone,
      label: t.methods.phone,
      value: phoneNumbers,
      href: `tel:${t.info.phone.replace(/\s+/g, "")}`,
      external: false,
      ltr: true
    }
  ];

  return (
    <>
      <PageHeader onNavigate={onNavigate} page="contact" translations={translations} />
      <section className="content-section">
        <div className="section-inner">
          <div className="page-heading contact-intro" data-reveal>
            <span className="eyebrow">{t.eyebrow}</span>
            <h1>{t.title}</h1>
            <p>{t.intro}</p>
          </div>

          <div className="contact-cards">
            {methods.map(({ key, Icon, label, value, href, external, ltr }, index) => (
              <a
                className="contact-card"
                href={href}
                key={key}
                data-reveal
                style={{ transitionDelay: `${index * 90}ms` }}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                <span className="contact-card-icon">
                  <Icon size={24} />
                </span>
                <span className="contact-card-label">{label}</span>
                <span
                  className={`contact-card-value ${Array.isArray(value) ? "phone-list" : ""}`}
                  {...(ltr ? { dir: "ltr" } : {})}
                >
                  {Array.isArray(value)
                    ? value.map((item) => <span key={item}>{item}</span>)
                    : value}
                </span>
              </a>
            ))}
          </div>

          <div className="contact-extra" data-reveal>
            <div className="contact-hours">
              <Clock size={19} />
              <span>
                <strong>{t.hours.title}</strong>
                {t.hours.value}
              </span>
            </div>
            <div className="contact-follow">
              <span className="contact-follow-label">{t.followUs}</span>
              <div className="social-links">
                {socialLinks.map((social) => {
                  const Icon = socialIcons[social.key];
                  return (
                    <a
                      aria-label={social.label}
                      href={social.url}
                      key={social.key}
                      rel="noopener noreferrer"
                      target="_blank"
                      title={social.label}
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
