import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { navItems, socialLinks } from "../data/content.js";

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin
};

function Footer({ onNavigate, translations }) {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">
            <img
              alt={translations.meta.company}
              className="footer-logo"
              src="/assets/nexus-logo.jpg"
            />
          </div>
          <p>{translations.footer.text}</p>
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
        <div className="footer-links">
          {navItems.map((item) => (
            <button key={item} type="button" onClick={() => onNavigate(item)}>
              {translations.nav[item]}
            </button>
          ))}
        </div>
        <address>
          <span>
            <MapPin size={17} />
            {translations.contact.info.location}
          </span>
          <span>
            <Mail size={17} />
            {translations.contact.info.email}
          </span>
          <span>
            <Phone size={17} />
            <span dir="ltr">{translations.contact.info.phone}</span>
          </span>
        </address>
      </div>
    </footer>
  );
}

export default Footer;
