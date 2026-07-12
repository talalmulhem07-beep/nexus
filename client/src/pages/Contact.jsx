import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { socialLinks } from "../data/content.js";
import PageHeader from "../components/PageHeader.jsx";

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin
};

const initialForm = {
  name: "",
  email: "",
  phone: "",
  message: ""
};

function Contact({ onNavigate, translations }) {
  const t = translations.contact;
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone || "-"}`,
        "",
        form.message
      ].join("\n")
    );

    window.location.href = `mailto:${t.info.email}?subject=${subject}&body=${body}`;
    setForm(initialForm);
    setStatus("success");
  };

  return (
    <>
      <PageHeader onNavigate={onNavigate} page="contact" translations={translations} />
      <section className="content-section page-section">
      <div className="section-inner contact-layout">
        <div className="page-heading contact-copy">
          <span className="eyebrow">{t.eyebrow}</span>
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
          <div className="contact-info">
            <span>
              <MapPin size={19} />
              {t.info.location}
            </span>
            <span>
              <Mail size={19} />
              {t.info.email}
            </span>
            <span>
              <Phone size={19} />
              <span dir="ltr">{t.info.phone}</span>
            </span>
          </div>
          <div className="social-links contact-social-links">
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

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            {t.labels.name}
            <input
              name="name"
              onChange={handleChange}
              placeholder={t.placeholders.name}
              required
              type="text"
              value={form.name}
            />
          </label>
          <label>
            {t.labels.email}
            <input
              name="email"
              onChange={handleChange}
              placeholder={t.placeholders.email}
              required
              type="email"
              value={form.email}
            />
          </label>
          <label>
            {t.labels.phone}
            <input
              name="phone"
              onChange={handleChange}
              placeholder={t.placeholders.phone}
              type="tel"
              value={form.phone}
            />
          </label>
          <label>
            {t.labels.message}
            <textarea
              name="message"
              onChange={handleChange}
              placeholder={t.placeholders.message}
              required
              rows="5"
              value={form.message}
            />
          </label>
          <button className="primary-button full-width" type="submit">
            {translations.actions.send}
          </button>
          {status === "success" && <p className="form-status success">{t.success}</p>}
          {status === "error" && <p className="form-status error">{t.error}</p>}
        </form>
      </div>
    </section>
    </>
  );
}

export default Contact;
