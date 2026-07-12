import { ChevronRight, Home } from "lucide-react";

function PageHeader({ onNavigate, page, translations }) {
  return (
    <div className="page-header">
      <div className="section-inner">
        <h1 className="page-header-title" data-reveal>{translations.nav[page]}</h1>
        <nav
          aria-label="Breadcrumb"
          className="breadcrumb"
          data-reveal
          style={{ transitionDelay: "80ms" }}
        >
          <button
            className="breadcrumb-link"
            type="button"
            onClick={() => onNavigate("home")}
          >
            <Home size={15} />
            {translations.nav.home}
          </button>
          <ChevronRight className="breadcrumb-separator" size={15} />
          <span className="breadcrumb-current">{translations.nav[page]}</span>
        </nav>
      </div>
    </div>
  );
}

export default PageHeader;
