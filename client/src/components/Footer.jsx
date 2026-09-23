import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { socialLinks } from "../data/content.js";

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin
};

function Footer({ translations }) {
  const currentYear = new Date().getFullYear();
  const phoneNumbers = translations.contact.info.phones || [
    translations.contact.info.phone
  ];

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand-section">
          <div className="footer-brand">
            <img
              alt={translations.meta.company}
              className="footer-logo"
              src="/assets/nexus-logo.jpg"
            />
          </div>
          <p>{translations.footer.text}</p>
        </div>
        <address className="footer-contact">
          <span>
            <MapPin size={17} />
            {translations.contact.info.location}
          </span>
          <span>
            <Mail size={17} />
            {translations.contact.info.email}
          </span>
          <span className="phone-list">
            <Phone size={17} />
            <span dir="ltr">
              {phoneNumbers.map((phone) => (
                <a href={`tel:${phone.replace(/\s/g, "")}`} key={phone}>
                  {phone}
                </a>
              ))}
            </span>
          </span>
        </address>
        <div className="footer-socials">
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
      <div className="footer-copyright">
        <p>© {currentYear} {translations.meta.company}. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
