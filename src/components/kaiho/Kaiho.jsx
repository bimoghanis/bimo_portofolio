import { useCallback, useEffect, useRef, useState } from "react";
import { FiDownload, FiX } from "react-icons/fi";
import "./kaiho.css";
import avatar from "../../assets/bimo-portrait-ink.webp";
import bgLogo from "../../assets/bg-logo.png";
import { setKaiho } from "../../hooks/useKaiho";
import { experiences } from "../../data/experience";
import { projects } from "../../data/projects";
import { visibleCertificates } from "../../data/certificates";
import { cvFiles } from "../../data/contact";
import { Missions, Arsenal, Certified, Profile, Contact } from "./screens";

/* 解放 (kaihō): the game-style portfolio. A main menu opens five screens; arrow keys, Enter and Esc work throughout. */

const fontsHref =
  "https://fonts.googleapis.com/css2?family=Anton&family=Yuji+Syuku&family=Zen+Kaku+Gothic+New:wght@500;700&display=swap";

const bootcampCount = projects.filter((project) => project.bootcamp).length;
const menuItems = [
  {
    key: "profile",
    label: "Profile",
    jp: "人物",
    desc: ["Profile", "Informatics graduate (S.Kom.) from Telkom University, based in Jakarta. Data first, with React and Python/ML on the side."],
  },
  {
    key: "missions",
    label: "Missions",
    jp: "任務",
    desc: [`Missions · ${experiences.length} roles`, "Speech AI evaluation at RWS, web development at ARGHA Co., and a 50M+ record migration at PuTI Telkom University."],
  },
  {
    key: "arsenal",
    label: "Arsenal",
    jp: "武器庫",
    desc: [`Arsenal · ${projects.length} projects`, `Data analysis, machine learning, web and mobile work, including ${bootcampCount} Data Scientist Bootcamp projects.`],
  },
  {
    key: "certified",
    label: "Certified",
    jp: "資格",
    desc: [`Certified · ${visibleCertificates.length} unlocked`, "Courses in data analysis, SQL, Python and AI from IBM, Coursera, Hacktiv8, Dicoding and more."],
  },
  {
    key: "contact",
    label: "Contact",
    jp: "連絡",
    desc: ["Contact", "Open to data analyst, data engineer, BI and software roles. Email, WhatsApp, LinkedIn, or grab the CV."],
  },
];

const screenKanji = { menu: "解放", profile: "人物", missions: "任務", arsenal: "武器庫", certified: "資格", contact: "連絡" };

/* Abilities: how many of the projects actually use each tool */
const abilityDefs = [
  { label: "Python", match: ["Python"] },
  { label: "Pandas", match: ["Pandas"] },
  { label: "Seaborn", match: ["Seaborn"] },
  { label: "SQL", match: ["SQL", "PostgreSQL"] },
  { label: "React", match: ["React"] },
];
const abilities = abilityDefs.map((ability) => ({
  label: ability.label,
  count: projects.filter((project) => project.tech.some((tech) => ability.match.includes(tech))).length,
}));
const abilityMax = Math.max(8, ...abilities.map((a) => a.count));

const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function CvButton() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (event) => {
      if (!ref.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);
  return (
    <div className="kh-cv" ref={ref}>
      <button type="button" className="kh-btn kh-btn-blaze" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>CV <FiDownload aria-hidden="true" style={{ display: "inline" }} /></span>
      </button>
      {open && (
        <div className="kh-cv-menu" role="menu">
          {cvFiles.map((cv) => (
            <a key={cv.download} role="menuitem" href={cv.file} download={cv.download} data-goatcounter-click={`cv-download-${cv.download}`}>
              {cv.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Kaiho() {
  const [screen, setScreen] = useState("menu");
  const [selected, setSelected] = useState(1);
  const [wiping, setWiping] = useState(false);
  const [intro, setIntro] = useState(() => !reducedMotion());
  const stageRef = useRef(null);
  const timers = useRef([]);

  // Page chrome while the mode is open: fonts, dark page background, title.
  useEffect(() => {
    let link = document.querySelector("link[data-kaiho-fonts]");
    if (!link) {
      link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = fontsHref;
      link.dataset.kaihoFonts = "true";
      document.head.appendChild(link);
    }
    const root = document.documentElement;
    const previousTitle = document.title;
    root.classList.add("kaiho");
    document.title = "Bimo Ghanis · 解放";
    const introTimer = window.setTimeout(() => setIntro(false), 1500);
    const pending = timers.current;
    return () => {
      root.classList.remove("kaiho");
      document.title = previousTitle;
      window.clearTimeout(introTimer);
      pending.forEach(window.clearTimeout);
    };
  }, []);

  // Screen change behind an ink sweep; the swap happens while the slab covers the page.
  const go = useCallback((next) => {
    if (reducedMotion()) {
      setScreen(next);
      window.scrollTo(0, 0);
      return;
    }
    setWiping(true);
    timers.current.push(
      window.setTimeout(() => {
        setScreen(next);
        window.scrollTo(0, 0);
      }, 260),
      window.setTimeout(() => setWiping(false), 580),
    );
  }, []);

  // Keyboard: arrows and Enter on the menu, Esc or Backspace to come back.
  useEffect(() => {
    const onKey = (event) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (/^[1-5]$/.test(event.key)) {
        const target = menuItems[Number(event.key) - 1];
        if (target.key !== screen) go(target.key);
      } else if (screen === "menu") {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          setSelected((index) => (index + 1) % menuItems.length);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          setSelected((index) => (index - 1 + menuItems.length) % menuItems.length);
        } else if (event.key === "Enter" && !(event.target instanceof HTMLButtonElement || event.target instanceof HTMLAnchorElement)) {
          go(menuItems[selected].key);
        }
      } else if (event.key === "Escape" || (event.key === "Backspace" && tag !== "INPUT")) {
        event.preventDefault();
        go("menu");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, selected, go]);

  // Parallax: the aura, figure and kanji drift at different depths with the pointer.
  useEffect(() => {
    if (screen !== "menu" || reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    let frame = 0;
    const move = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const stage = stageRef.current;
        if (!stage) return;
        stage.style.setProperty("--mx", ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        stage.style.setProperty("--my", ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [screen]);

  const back = () => go("menu");
  const current = menuItems[selected];

  return (
    <div className="kh">
      <div className="kh-speed" aria-hidden="true" />
      <div key={screen} className="kh-vert" aria-hidden="true">{screenKanji[screen]}</div>

      <header className="kh-top">
        <button type="button" className="kh-brand" onClick={() => go("menu")} aria-label="Back to the 解放 menu">
          <span
            className="kh-logo"
            aria-hidden="true"
            style={{ WebkitMask: `url(${bgLogo}) center / contain no-repeat`, mask: `url(${bgLogo}) center / contain no-repeat` }}
          />
          <span><span className="kh-brand-name">BIMO GHANIS · </span>解放</span>
        </button>
        <div className="kh-actions">
          <CvButton />
          <button
            type="button"
            className="kh-btn kh-btn-ghost"
            onClick={() => setKaiho(false)}
            data-goatcounter-click="kaiho-exit"
            aria-label="Leave 解放 and return to the standard portfolio"
          >
            <span>通常 <FiX aria-hidden="true" style={{ display: "inline" }} /></span>
          </button>
        </div>
      </header>

      <main>
        {screen === "menu" && (
          <section className="kh-menu-screen" aria-label="Main menu">
            <nav className="kh-menu" aria-label="Portfolio sections">
              {menuItems.map((item, index) => (
                <button
                  key={item.key}
                  type="button"
                  className="kh-item"
                  aria-current={index === selected ? "true" : undefined}
                  onMouseEnter={() => setSelected(index)}
                  onFocus={() => setSelected(index)}
                  onClick={() => go(item.key)}
                  data-goatcounter-click={`kaiho-menu-${item.key}`}
                >
                  {item.label}
                  <small lang="ja">{item.jp}</small>
                </button>
              ))}
            </nav>
            <p key={current.key} className="kh-desc" aria-live="polite">
              <b>{current.desc[0]}</b>
              {current.desc[1]}
            </p>

            <div ref={stageRef} className="kh-stage" aria-hidden="true">
              <div className="kh-aura" />
              <img className="kh-figure" src={avatar} alt="" />
              <span className="kh-stage-kanji">ビモ</span>
            </div>

            <div className="kh-plate">
              <p className="kh-name">Bimo Ghanis</p>
              <p className="kh-kana" lang="ja">ビモ・ガニス</p>
              <p className="kh-class">DATA &amp; SOFTWARE ENGINEER · JAKARTA</p>
              <p className="kh-open"><i aria-hidden="true" />Open to full-time roles</p>
            </div>

            <aside className="kh-stats" aria-label="Abilities">
              <h2>Abilities</h2>
              <p>Used in N of {projects.length} projects</p>
              {abilities.map((ability, i) => (
                <div key={ability.label} className="kh-stat">
                  <span>{ability.label}</span>
                  <span className="kh-bar" aria-hidden="true">
                    {Array.from({ length: abilityMax }, (_, n) => (
                      <span key={n} className={n < ability.count ? "on" : undefined} style={{ animationDelay: `${300 + i * 80 + n * 30}ms` }} />
                    ))}
                  </span>
                  <em>{ability.count}</em>
                </div>
              ))}
            </aside>
          </section>
        )}
        {screen === "profile" && <Profile onBack={back} />}
        {screen === "missions" && <Missions onBack={back} />}
        {screen === "arsenal" && <Arsenal onBack={back} />}
        {screen === "certified" && <Certified onBack={back} />}
        {screen === "contact" && <Contact onBack={back} />}
      </main>

      <footer className="kh-bottom">
        <span>{screen === "menu" ? "I turn messy data into systems people can trust." : "Press Esc to return to the menu."}</span>
        <span className="kh-keys" aria-hidden="true">
          <span><kbd>↑↓</kbd>Select</span>
          {screen === "menu" && <span><kbd>⏎</kbd>Confirm</span>}
          {screen !== "menu" && <span><kbd>Esc</kbd>Back</span>}
          <span><kbd>1-5</kbd>Jump</span>
        </span>
      </footer>

      {wiping && <div className="kh-wipe" aria-hidden="true" />}
      {intro && (
        <div className="kh-intro" aria-hidden="true">
          <span>始動</span>
        </div>
      )}
    </div>
  );
}
