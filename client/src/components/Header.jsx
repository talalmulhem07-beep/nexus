import { Languages, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems } from "../data/content.js";

function Header({
  currentPage,
  language,
  onLanguageChange,
  onNavigate,
  onThemeChange,
  themeIcon,
  translations
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavigate = (page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <button
        className="brand-button"
        type="button"
        onClick={() => handleNavigate("home")}
      >
        <img
          alt={translations.meta.company}
          className="brand-logo"
          src="/assets/nexus-logo.jpg"
        />
      </button>

      <nav className={`site-nav ${menuOpen ? "is-open" : ""}`}>
        {navItems.map((item) => (
          <button
            className={currentPage === item ? "nav-link is-active" : "nav-link"}
            key={item}
            type="button"
            onClick={() => handleNavigate(item)}
          >
            {translations.nav[item]}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <button
          className="icon-button"
          type="button"
          onClick={onLanguageChange}
          aria-label={translations.actions.language}
          title={translations.actions.language}
        >
          <Languages size={19} />
          <span>{language === "en" ? "ع" : "EN"}</span>
        </button>
        <button
          className="icon-button square"
          type="button"
          onClick={onThemeChange}
          aria-label={translations.actions.theme}
          title={translations.actions.theme}
        >
          {themeIcon}
        </button>
        <button
          className="icon-button square menu-button"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={
            menuOpen ? translations.actions.close : translations.actions.menu
          }
          title={menuOpen ? translations.actions.close : translations.actions.menu}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

export default Header;
