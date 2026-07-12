import { useEffect, useMemo, useState } from "react";
import { Moon, Sun } from "lucide-react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import { translations } from "./data/content.js";

const pages = {
  home: Home,
  about: About,
  services: Services,
  contact: Contact
};

function App() {
  const [language, setLanguage] = useState("en");
  const [theme, setTheme] = useState("light");
  const [page, setPage] = useState("home");
  const t = translations[language];
  const CurrentPage = pages[page];

  const themeIcon = useMemo(() => {
    return theme === "dark" ? <Sun size={19} /> : <Moon size={19} />;
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.meta.dir;
    document.documentElement.dataset.theme = theme;
  }, [language, theme, t.meta.dir]);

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
        <CurrentPage onNavigate={navigate} translations={t} />
      </main>
      <Footer onNavigate={navigate} translations={t} />
    </div>
  );
}

export default App;

