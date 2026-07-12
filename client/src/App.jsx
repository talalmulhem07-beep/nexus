import { useEffect, useMemo, useState } from "react";
import { Moon, Sun } from "lucide-react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import { translations } from "./data/content.js";
import { useScrollReveal } from "./hooks/useScrollReveal.js";

const pages = {
  home: Home,
  about: About,
  services: Services,
  contact: Contact
};

const getDeviceLanguage = () => {
  if (typeof navigator === "undefined") return "en";
  const browserLang = navigator.language?.toLowerCase().split("-")[0];
  return browserLang === "ar" ? "ar" : "en";
};

const getDeviceTheme = () => {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

function App() {
  const [language, setLanguage] = useState(() => {
    if (typeof window === "undefined") return "en";
    const saved = localStorage.getItem("nexus-language");
    return saved || getDeviceLanguage();
  });
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "light";
    const saved = localStorage.getItem("nexus-theme");
    return saved || getDeviceTheme();
  });
  const [page, setPage] = useState("home");
  const t = translations[language];
  const CurrentPage = pages[page];

  useScrollReveal(page);

  const themeIcon = useMemo(() => {
    return theme === "dark" ? <Sun size={19} /> : <Moon size={19} />;
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("nexus-language", language);
    document.documentElement.lang = language;
    document.documentElement.dir = t.meta.dir;
  }, [language, t.meta.dir]);

  useEffect(() => {
    localStorage.setItem("nexus-theme", theme);
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const switchLanguage = () => {
    setLanguage((current) => (current === "en" ? "ar" : "en"));
  };

  const switchTheme = () => {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  };

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="app-shell">
      <Header
        currentPage={page}
        language={language}
        onLanguageChange={switchLanguage}
        onNavigate={navigate}
        onThemeChange={switchTheme}
        themeIcon={themeIcon}
        translations={t}
      />
      <main>
        <div className="page-transition" key={page}>
          <CurrentPage onNavigate={navigate} translations={t} />
        </div>
      </main>
      <Footer onNavigate={navigate} translations={t} />
    </div>
  );
}

export default App;

