import { useState, useEffect, useRef, useLayoutEffect } from "react";
import { FiMenu, FiX, FiDownload, FiSun, FiMoon, FiChevronDown } from "react-icons/fi";
import PropTypes from "prop-types";
import cvEnglish from "../assets/CV-Bimo-Ghanis-EN.pdf";
import cvIndonesian from "../assets/CV-Bimo-Ghanis-ID.pdf";
import bgLogo from "../assets/bg-logo.png";

import useTheme from "../hooks/useTheme";
import { setKaiho } from "../hooks/useKaiho";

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

const dropEase = "ease-[cubic-bezier(0.16,1,0.3,1)]";

const CvMenu = ({ compact = false, onWood = false }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`relative ${compact ? "flex-1" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Download CV"
        className={`${compact ? "flex w-full" : "inline-flex"} items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-[background-color,color,opacity] duration-500 hover:opacity-90 ${
          onWood ? "bg-white text-[#2a0f3d]" : "bg-[var(--text-main)] text-[var(--bg-main)]"
        }`}
      >
        <FiDownload aria-hidden="true" />
        CV
        <FiChevronDown className={`text-xs transition-transform duration-300 ${dropEase} ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      <div
        role="menu"
        className={`absolute right-0 z-50 min-w-[190px] rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] p-1.5 shadow-[0_18px_40px_-14px_var(--shadow-main)] transition-[opacity,transform,filter] duration-300 ${dropEase} ${
          compact ? "bottom-full mb-2 origin-bottom-right" : "top-full mt-2 origin-top-right"
        } ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100 blur-0"
            : `pointer-events-none scale-95 opacity-0 blur-[2px] ${compact ? "translate-y-2" : "-translate-y-2"}`
        }`}
      >
        {cvOptions.map((option, index) => (
          <a data-goatcounter-click={`cv-download-${option.download}`}
            key={option.label}
            role="menuitem"
            href={option.file}
            download={option.download}
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className={`flex items-center justify-between gap-4 rounded-xl px-3 py-2.5 text-sm font-medium text-[var(--text-soft)] transition-[background-color,color,opacity,transform] duration-300 ${dropEase} hover:bg-[var(--bg-soft)] hover:text-[var(--text-main)] ${
              open ? "translate-x-0 opacity-100" : "translate-x-1 opacity-0"
            }`}
            style={{ transitionDelay: open ? `${90 + index * 60}ms` : "0ms" }}
          >
            {option.label}
            <FiDownload aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
};

CvMenu.propTypes = {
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
      // Hysteresis so the bar doesn't flicker around the threshold.
      setScrolled((was) => (was ? window.scrollY > 16 : window.scrollY > 80));

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // One shared in-out curve and duration so every part of the morph moves together.
  const ease = "ease-[cubic-bezier(0.65,0,0.35,1)]";

  return (
    <>
      <nav aria-label="Primary navigation" className="pointer-events-none fixed inset-x-0 top-0 z-50">
        {/*
          The bar morphs on scroll: at the top it spans the page with a wood capsule in the middle.
          Once you scroll, it shrinks into a small dark-oak pill in the top-left corner showing the
          logo, the section you are reading and a menu button, so it stays out of the content.
        */}
        <div
          className={`pointer-events-auto relative flex items-center transition-all duration-[800ms] will-change-[width,margin,padding] ${ease} motion-reduce:transition-none ${
            scrolled
              ? "ml-4 mt-3 w-[250px] max-w-[250px] rounded-full py-1.5 pl-2.5 pr-1.5 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.6)] ring-1 ring-transparent dark:ring-white/12 md:ml-6"
              : "ml-[max(0px,calc((100%-1280px)/2))] mt-0 w-full max-w-[1280px] rounded-none px-6 py-5 md:px-12 lg:px-24 2xl:ml-[max(0px,calc((100%-1536px)/2))] 2xl:max-w-[1536px]"
          }`}
        >
          {/* Wood surface of the island (fades in on scroll) */}
          <span
            className={`wood pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-[800ms] ${ease} ${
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
            className={`group relative inline-flex items-center transition-[padding] duration-[800ms] ${ease} ${scrolled ? "flex-none pl-1" : "flex-1 pl-0"}`}
            aria-label="Bimo Ghanis, back to home"
          >
            <span
              className={`block transition-all duration-[800ms] ${ease} group-hover:-rotate-6 group-hover:scale-110 ${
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
          <span
            className={`relative overflow-hidden whitespace-nowrap border-l text-sm font-medium text-white transition-[max-width,opacity,margin,padding,border-color] duration-[800ms] ${ease} ${
              scrolled ? "ml-3 max-w-[150px] flex-1 border-white/20 pl-3 opacity-100 delay-150" : "ml-0 max-w-0 border-transparent pl-0 opacity-0"
            }`}
            aria-live="polite"
          >
            <span key={activeHref} className="fade-swap block truncate">
              {navItems.find((item) => item.href === activeHref)?.label ?? "Home"}
            </span>
          </span>

          {/* Desktop menu: its own wood capsule at the top, hidden once the bar becomes the corner pill */}
          <div
            ref={capsuleRef}
            className={`relative hidden flex-none items-center overflow-hidden rounded-full transition-[max-width,opacity,padding,box-shadow] duration-[800ms] ${ease} lg:flex ${
              scrolled
                ? "pointer-events-none max-w-0 p-0 opacity-0 shadow-none"
                : "max-w-[760px] p-1.5 opacity-100 shadow-[0_10px_28px_-18px_rgba(0,0,0,0.35)]"
            }`}
            aria-hidden={scrolled ? "true" : undefined}
          >
            <span
              className={`wood pointer-events-none absolute inset-0 rounded-full transition-opacity duration-[800ms] ${ease} ${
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
                  tabIndex={scrolled ? -1 : undefined}
                  className={`relative z-10 whitespace-nowrap rounded-full px-4 py-2 text-[15px] font-medium text-white transition-opacity duration-300 ${
                    isActive ? "opacity-100" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Desktop actions */}
          <div
            className={`relative hidden items-center justify-end gap-2 transition-[max-width,opacity] duration-[800ms] ${ease} lg:flex ${
              scrolled ? "pointer-events-none max-w-0 flex-none opacity-0" : "max-w-[400px] flex-1 opacity-100"
            }`}
            aria-hidden={scrolled ? "true" : undefined}
          >
            <button
              type="button"
              onClick={() => setKaiho(true)}
              data-goatcounter-click="kaiho-open-navbar"
              aria-label="Open 解放, the game-style version of this portfolio"
              title="解放 · game mode"
              className={scrolled ? `${woodButton} px-3` : `${iconButton} px-3.5`}
            >
              <span lang="ja" className="text-[15px] font-semibold tracking-[0.08em]">解放</span>
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className={scrolled ? `${woodButton} w-10` : `${iconButton} w-10 px-0`}
            >
              {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
            </button>

            <CvMenu onWood={scrolled} />
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className={`relative ml-2 text-lg ${scrolled ? `${woodButton} fade-swap h-9 w-9` : `${iconButton} w-10 px-0 lg:hidden`}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          id="mobile-navigation"
          className={`mt-3 origin-top-left transition-[opacity,transform,filter] duration-500 ${ease} ${scrolled ? "" : "lg:hidden"} ${
            menuOpen
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100 blur-0"
              : "pointer-events-none -translate-y-3 scale-[0.96] opacity-0 blur-[3px]"
          }`}
        >
          <div className={scrolled ? "ml-4 w-[250px] pb-5 md:ml-6" : "container mx-auto px-6 pb-5 md:px-12"}>
            <div className="wood flex flex-col rounded-2xl px-5 pb-4 pt-2 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.6)] ring-1 ring-transparent dark:ring-white/12">
              {navItems.map((item, index) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  tabIndex={menuOpen ? undefined : -1}
                  aria-current={activeHref === item.href ? "true" : undefined}
                  className={`border-b border-[var(--on-wood-line)] py-3 font-medium text-[var(--on-wood)] transition-[opacity,transform] duration-500 ${ease} ${
                    menuOpen ? "translate-y-0" : "-translate-y-1.5"
                  } ${
                    !menuOpen ? "opacity-0" : activeHref === item.href ? "opacity-100" : "opacity-75 hover:opacity-100"
                  }`}
                  style={{ transitionDelay: menuOpen ? `${80 + index * 45}ms` : "0ms" }}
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

                <CvMenu compact onWood />
              </div>
              <button
                type="button"
                onClick={() => { setMenuOpen(false); setKaiho(true); }}
                data-goatcounter-click="kaiho-open-menu"
                className={`${woodButton} mt-2 w-full justify-center gap-2`}
              >
                <span lang="ja" className="font-semibold tracking-[0.08em]">解放</span>
                <span className="text-xs opacity-75">Game mode</span>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

