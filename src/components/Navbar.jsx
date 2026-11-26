import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { FiMenu, FiX, FiDownload, FiSun, FiMoon, FiChevronDown } from "react-icons/fi";
import PropTypes from "prop-types";
import cvEnglish from "../assets/CV_Bimo Ghanis ENG August.pdf";
import cvIndonesian from "../assets/CV_Bimo Ghanis INDO August.pdf";
import bgLogo from "../assets/bg-logo.png";

import useTheme from "../hooks/useTheme";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

const cvOptions = [
  { label: "English CV", file: cvEnglish, download: "CV-Bimo-Ghanis-EN.pdf" },
  { label: "CV Indonesia", file: cvIndonesian, download: "CV-Bimo-Ghanis-ID.pdf" },
];

const ResumeMenu = ({ compact = false, onWood = false }) => (
  <details className={`relative ${compact ? "flex-1" : ""}`}>
    <summary
      className={`${compact ? "flex w-full" : "inline-flex"} cursor-pointer list-none items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-[background-color,color,opacity] duration-500 hover:opacity-90 ${
        onWood ? "bg-white text-[#130a04]" : "bg-[var(--text-main)] text-[var(--bg-main)]"
      }`}
      aria-label="Choose CV language"
    >
      <FiDownload aria-hidden="true" />
      Resume
      <FiChevronDown className="text-xs" aria-hidden="true" />
    </summary>
    <div className={`${compact ? "mt-2 w-full" : "absolute right-0 top-full z-50 mt-2 min-w-[180px]"} rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] p-1.5 shadow-[0_12px_32px_-12px_var(--shadow-main)]`}>
      {cvOptions.map(option => (
        <a
          key={option.label}
          href={option.file}
          download={option.download}
          className="flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-soft)] transition-colors hover:bg-[var(--bg-soft)] hover:text-[var(--text-main)]"
        >
          {option.label}
          <FiDownload aria-hidden="true" />
        </a>
      ))}
    </div>
  </details>
);

ResumeMenu.propTypes = {
  compact: PropTypes.bool,
  onWood: PropTypes.bool,
};

const woodButton =
  "inline-flex h-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-sm text-white transition-colors duration-500 hover:border-white/60";

const iconButton =
  "inline-flex h-10 shrink-0 whitespace-nowrap items-center justify-center gap-2 rounded-full border border-[var(--border-main)] bg-[var(--bg-main)] px-3 text-sm font-medium text-[var(--text-soft)] transition-colors hover:border-[var(--text-main)] hover:text-[var(--text-main)]";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const { theme, toggleTheme } = useTheme();
  const [activeHref, setActiveHref] = useState("#home");
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const capsuleRef = useRef(null);

  // Highlight the section currently in view.
  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Slide the white pill behind the active link.
  useLayoutEffect(() => {
    const capsule = capsuleRef.current;
    if (!capsule) return;
    const place = () => {
      const link = capsule.querySelector(`a[href="${activeHref}"]`);
      if (!link) return;
      setIndicator({ left: link.offsetLeft, width: link.offsetWidth, ready: true });
    };
    place();
    const settle = window.setTimeout(place, 750);
    window.addEventListener("resize", place);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("resize", place);
    };
  }, [activeHref, scrolled]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const ease = "ease-[cubic-bezier(0.16,1,0.3,1)]";

  return (
    <>
      <nav aria-label="Primary navigation" className="pointer-events-none fixed inset-x-0 top-0 z-50">
        {/*
          The bar morphs on scroll: at the top it spans the page with a wood capsule in the middle.
          Once you scroll, it shrinks into a small dark-oak pill in the top-left corner showing the
          logo, the section you are reading and a menu button, so it stays out of the content.
        */}
        <div
          className={`pointer-events-auto relative grid items-center gap-3 transition-all duration-700 ${ease} motion-reduce:transition-none ${
            scrolled
              ? "ml-4 mt-3 w-[250px] max-w-[250px] grid-cols-[auto_1fr_auto] rounded-full py-1.5 pl-2.5 pr-1.5 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.6)] ring-1 ring-transparent dark:ring-white/12 md:ml-6"
              : "ml-[max(0px,calc((100%-1280px)/2))] mt-0 w-full max-w-[1280px] grid-cols-[1fr_auto] rounded-none px-6 py-5 md:px-12 lg:grid-cols-[1fr_auto_1fr] lg:px-24 2xl:ml-[max(0px,calc((100%-1536px)/2))] 2xl:max-w-[1536px]"
          }`}
        >
          {/* Wood surface of the island (fades in on scroll) */}
          <span
            className={`wood pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-700 ${ease} ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          />
          {/* One light sweep across the island each time it forms */}
          {scrolled && (
            <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]" aria-hidden="true">
              <span className="island-shine absolute inset-y-0 -left-1/3 w-1/3" />
            </span>
          )}
          {/* Reading progress along the island's bottom edge */}
          <span
            className={`pointer-events-none absolute inset-x-7 bottom-[3px] h-px bg-white/10 transition-opacity duration-500 ${
              scrolled ? "opacity-100" : "opacity-0"
            }`}
            aria-hidden="true"
          >
            <span className="block h-full bg-white/70 transition-[width] duration-150 ease-out" style={{ width: `${scrollProgress}%` }} />
          </span>

          {/* Brand: logo mark */}
          <a
            href="#home"
            className={`group relative inline-flex items-center justify-self-start transition-[padding] duration-700 ${ease} ${scrolled ? "pl-1" : "pl-0"}`}
            aria-label="Bimo Ghanis, back to home"
          >
            <span
              className={`block transition-all duration-700 ${ease} group-hover:-rotate-6 group-hover:scale-110 ${
                scrolled ? "h-6 w-8 bg-white" : "h-9 w-12 bg-[var(--text-main)]"
              }`}
              style={{
                WebkitMaskImage: `url(${bgLogo})`,
                maskImage: `url(${bgLogo})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
              aria-hidden="true"
            />
          </a>

          {/* In the corner pill: the section you are reading */}
          {scrolled && (
            <span
              key={activeHref}
              className="fade-swap relative truncate border-l border-white/20 pl-3 text-sm font-medium text-white"
              aria-live="polite"
            >
              {navItems.find((item) => item.href === activeHref)?.label ?? "Home"}
            </span>
          )}

          {/* Desktop menu: its own wood capsule at the top, hidden once the bar becomes the corner pill */}
          <div
            ref={capsuleRef}
            className={`relative hidden items-center justify-self-center rounded-full p-1.5 transition-shadow duration-700 ${ease} ${scrolled ? "" : "lg:flex"} ${
              scrolled ? "shadow-none" : "shadow-[0_14px_34px_-14px_rgba(0,0,0,0.45)]"
            }`}
          >
            <span
              className={`wood pointer-events-none absolute inset-0 rounded-full transition-opacity duration-700 ${ease} ${
                scrolled ? "opacity-0" : "opacity-100"
              }`}
              aria-hidden="true"
            />
            <span
              className={`absolute top-1.5 bottom-1.5 rounded-full bg-white/[0.16] ring-1 ring-white/20 transition-all duration-500 ${ease} motion-reduce:transition-none`}
              style={{ left: indicator.left, width: indicator.width, opacity: indicator.ready ? 1 : 0 }}
              aria-hidden="true"
            />
            {navItems.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative z-10 rounded-full px-4 py-2 text-[15px] font-medium text-white transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Desktop actions */}
          <div className={`relative hidden items-center gap-2 justify-self-end ${scrolled ? "" : "lg:flex"}`}>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className={scrolled ? `${woodButton} w-10` : `${iconButton} w-10 px-0`}
            >
              {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
            </button>

            <ResumeMenu onWood={scrolled} />
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`relative justify-self-end text-lg ${scrolled ? `${woodButton} h-9 w-9` : `${iconButton} w-10 px-0 lg:hidden`}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-navigation"
          className={`pointer-events-auto overflow-hidden transition-all duration-500 ease-in-out ${scrolled ? "" : "lg:hidden"} ${
            menuOpen
              ? "mt-3 max-h-[680px] opacity-100"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className={scrolled ? "ml-4 w-[250px] pb-5 md:ml-6" : "container mx-auto px-6 pb-5 md:px-12"}>
            <div className="wood flex flex-col rounded-2xl px-5 pb-4 pt-2 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.6)] ring-1 ring-transparent dark:ring-white/12">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={activeHref === item.href ? "true" : undefined}
                  className={`border-b border-[var(--on-wood-line)] py-3 font-medium text-[var(--on-wood)] transition-opacity ${
                    activeHref === item.href ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </a>
              ))}

              {/* Theme + resume live inside the panel so nothing floats over the page */}
              <div className="mt-4 flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className={`${woodButton} flex-1 gap-2 px-3`}
                >
                  {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
                  {theme === "dark" ? "Light" : "Dark"}
                </button>

                <ResumeMenu compact onWood />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

