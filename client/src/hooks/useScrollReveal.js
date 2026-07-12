import { useEffect } from "react";

// Reveals any element carrying a [data-reveal] attribute as it scrolls into
// view. Re-scans whenever `dep` changes (e.g. on page navigation) so freshly
// mounted content animates in too.
//
// The revealed state is tracked with a `data-revealed` attribute (not a class)
// on purpose: React owns each element's `className`, so a class added here would
// be wiped the next time React re-renders that element (e.g. toggling a FAQ
// item). A data attribute React never renders is left untouched across renders.
//
// Animations are a progressive enhancement: the `reveal-ready` class is only
// present when the browser can genuinely support them (set in index.html before
// paint). If it is absent, content is shown immediately with no animation, so
// content can never be left invisible.
export function useScrollReveal(dep) {
  useEffect(() => {
    if (typeof window === "undefined") return undefined;

    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));

    if (
      !root.classList.contains("reveal-ready") ||
      !("IntersectionObserver" in window)
    ) {
      elements.forEach((el) => el.setAttribute("data-revealed", ""));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-revealed", "");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => {
      el.removeAttribute("data-revealed");
      observer.observe(el);
    });

    // Safety net: never leave content hidden even if the observer misfires.
    const safety = window.setTimeout(() => {
      elements.forEach((el) => el.setAttribute("data-revealed", ""));
    }, 3000);

    return () => {
      window.clearTimeout(safety);
      observer.disconnect();
    };
  }, [dep]);
}
