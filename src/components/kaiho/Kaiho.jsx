import { useCallback, useEffect, useRef, useState } from "react";
import PropTypes from "prop-types";
import { FiAward, FiDownload, FiVolume2, FiVolumeX, FiX, FiLock } from "react-icons/fi";
import "./kaiho.css";
import avatar from "../../assets/bimo-portrait-ink.webp";
import bgLogo from "../../assets/bg-logo.png";
import { setKaiho } from "../../hooks/useKaiho";
import { experiences } from "../../data/experience";
import { projects } from "../../data/projects";
import { visibleCertificates } from "../../data/certificates";
import { cvFiles } from "../../data/contact";
import { Missions, Arsenal, Certified, Profile, Contact } from "./screens";
import Embers from "./Embers";
import { sfx, enableAudio } from "./sfx";
import { achievementDefs, loadAchievements, saveAchievements } from "./achievements";
import { buzz, useGamepad, useSwipe } from "./input";

/* 解放 (kaihō): the game-style portfolio. A title screen leads to a main menu with five screens.
   Keyboard, gamepad and swipes all work; sound is opt-in; achievements reward exploring. */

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
const screenOrder = menuItems.map((item) => item.key);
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
const isTouch = () => window.matchMedia?.("(hover: none)").matches;

function CvButton({ onDownload }) {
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
            <a
              key={cv.download}
              role="menuitem"
              href={cv.file}
              download={cv.download}
              onClick={onDownload}
              data-goatcounter-click={`cv-download-${cv.download}`}
            >
              {cv.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

CvButton.propTypes = { onDownload: PropTypes.func.isRequired };

/* Title screen: any key, click, tap or gamepad button starts the game */
function StartScreen({ onStart }) {
  return (
    <div className="kh-start" role="dialog" aria-label="解放 title screen" onPointerDown={(event) => {
      if (event.target.closest("[data-skip-start]")) return;
      onStart();
    }}>
      <div className="kh-start-lines" aria-hidden="true" />
      <button type="button" className="kh-start-exit" data-skip-start onClick={() => setKaiho(false)}>
        通常 · Exit <FiX aria-hidden="true" style={{ display: "inline" }} />
      </button>
      <div className="kh-start-inner">
        <span
          className="kh-start-logo"
          aria-hidden="true"
          style={{ WebkitMask: `url(${bgLogo}) center / contain no-repeat`, mask: `url(${bgLogo}) center / contain no-repeat` }}
        />
        <p className="kh-start-kanji" lang="ja">解放</p>
        <h1 className="kh-start-title">Bimo Ghanis</h1>
        <p className="kh-start-sub">DATA &amp; SOFTWARE ENGINEER · PORTFOLIO</p>
        <button type="button" className="kh-start-press" data-skip-start onClick={onStart} autoFocus>
          {isTouch() ? "Tap to start" : "Press any key"}
        </button>
      </div>
    </div>
  );
}

StartScreen.propTypes = { onStart: PropTypes.func.isRequired };

function AchievementsPanel({ unlocked, onClose }) {
  const closeRef = useRef(null);
  useEffect(() => closeRef.current?.focus(), []);
  return (
    <div className="kh-modal" role="dialog" aria-modal="true" aria-labelledby="kh-ach-title" onPointerDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <div className="kh-modal-box">
        <div className="kh-modal-head">
          <h2 id="kh-ach-title" className="kh-label">
            Achievements · 実績 {unlocked.size}/{achievementDefs.length}
          </h2>
          <button ref={closeRef} type="button" className="kh-btn kh-btn-ghost" onClick={onClose} aria-label="Close achievements">
            <span><FiX aria-hidden="true" style={{ display: "inline" }} /></span>
          </button>
        </div>
        <ul className="kh-ach-list">
          {achievementDefs.map((a) => {
            const done = unlocked.has(a.id);
            return (
              <li key={a.id} className={done ? "is-done" : undefined}>
                <span className="kh-medal" aria-hidden="true">{done ? a.jp : <FiLock />}</span>
                <span>
                  <strong>{done ? a.title : "???"}</strong>
                  <span>{done ? a.desc : a.hint ?? "Keep exploring."}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

AchievementsPanel.propTypes = { unlocked: PropTypes.instanceOf(Set).isRequired, onClose: PropTypes.func.isRequired };

export default function Kaiho() {
  const [started, setStarted] = useState(false);
  const [screen, setScreen] = useState("menu");
  const [selected, setSelected] = useState(1);
  const [wiping, setWiping] = useState(false);
  const [intro, setIntro] = useState(false);
  const [sound, setSound] = useState(() => {
    try { return localStorage.getItem("kaiho-sound") === "1"; } catch { return false; }
  });
  const [unlocked, setUnlocked] = useState(loadAchievements);
  const [toasts, setToasts] = useState([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [charging, setCharging] = useState(false);
  const [unleashed, setUnleashed] = useState(false);

  const stageRef = useRef(null);
  const timers = useRef([]);
  const soundRef = useRef(sound);
  const unlockedRef = useRef(unlocked);
  const visited = useRef(new Set());
  const missionsSeen = useRef(new Set());
  const projectsSeen = useRef(new Set());
  const chargeTimer = useRef(0);
  const taps = useRef([]);
  const tiltEl = useRef(null);
  const startedRef = useRef(false);

  const later = (fn, ms) => timers.current.push(window.setTimeout(fn, ms));

  const play = useCallback((name) => {
    if (soundRef.current) sfx[name]?.();
  }, []);

  const unlock = useCallback((id) => {
    if (unlockedRef.current.has(id)) return;
    const next = new Set(unlockedRef.current).add(id);
    unlockedRef.current = next;
    saveAchievements(next);
    setUnlocked(next);
    const def = achievementDefs.find((a) => a.id === id);
    const key = `${id}-${Date.now()}`;
    setToasts((list) => [...list, { key, def }]);
    later(() => setToasts((list) => list.filter((t) => t.key !== key)), 3400);
    if (soundRef.current) sfx.unlock();
    buzz(20);
  }, []);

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
    const pending = timers.current;
    const charge = chargeTimer;
    return () => {
      root.classList.remove("kaiho");
      document.title = previousTitle;
      pending.forEach(window.clearTimeout);
      window.clearTimeout(charge.current);
    };
  }, []);

  const start = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setStarted(true);
    play("start");
    buzz(25);
    if (!reducedMotion()) {
      setIntro(true);
      later(() => setIntro(false), 1500);
    }
    unlock("first");
  }, [play, unlock]);

  // Screen change behind an ink sweep; the swap happens while the slab covers the page.
  const go = useCallback(
    (next) => {
      play(next === "menu" ? "back" : "confirm");
      buzz(10);
      if (next !== "menu") {
        visited.current.add(next);
        if (visited.current.size === screenOrder.length) unlock("explorer");
      }
      if (reducedMotion()) {
        setScreen(next);
        window.scrollTo(0, 0);
        return;
      }
      setWiping(true);
      later(() => {
        setScreen(next);
        window.scrollTo(0, 0);
      }, 260);
      later(() => setWiping(false), 580);
    },
    [play, unlock],
  );

  const select = useCallback(
    (index) => {
      if (index === selected) return;
      play("select");
      setSelected(index);
    },
    [selected, play],
  );

  // The hidden move: hold Space on the menu (or tap the figure three times).
  const release = useCallback(() => {
    window.clearTimeout(chargeTimer.current);
    setCharging(false);
    setUnleashed(true);
    play("release");
    buzz([30, 40, 80]);
    unlock("secret");
    later(() => setUnleashed(false), 2600);
  }, [play, unlock]);

  const onScreenEvent = useCallback(
    (type, payload) => {
      if (type === "mission") {
        missionsSeen.current.add(payload);
        if (missionsSeen.current.size >= experiences.length) unlock("briefing");
      } else if (type === "project") {
        projectsSeen.current.add(payload);
        if (projectsSeen.current.size >= 5) unlock("keen");
      } else if (type === "cert") {
        unlock("verified");
      } else if (type === "contact" || type === "cv") {
        unlock("recruiter");
      }
      if (type === "select") {
        play("select");
        buzz(6);
      }
    },
    [play, unlock],
  );

  // Keyboard (gamepads and swipes are translated into the same keys).
  useEffect(() => {
    const isControl = (target) => target instanceof HTMLButtonElement || target instanceof HTMLAnchorElement;
    const onKey = (event) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (!started) {
        if (!["Tab", "Shift"].includes(event.key)) {
          event.preventDefault();
          start();
        }
        return;
      }
      if (panelOpen) {
        if (event.key === "Escape") setPanelOpen(false);
        return;
      }
      if (event.key === " " && screen === "menu" && !isControl(event.target)) {
        event.preventDefault();
        if (!event.repeat && !charging && !unleashed) {
          setCharging(true);
          play("charge");
          chargeTimer.current = window.setTimeout(release, 900);
        }
        return;
      }
      if (/^[1-5]$/.test(event.key)) {
        const target = screenOrder[Number(event.key) - 1];
        if (target !== screen) go(target);
      } else if ((event.key === "PageDown" || event.key === "PageUp") && screen !== "menu") {
        event.preventDefault();
        const i = screenOrder.indexOf(screen);
        const step = event.key === "PageDown" ? 1 : -1;
        go(screenOrder[(i + step + screenOrder.length) % screenOrder.length]);
      } else if (screen === "menu") {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          select((selected + 1) % menuItems.length);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          select((selected - 1 + menuItems.length) % menuItems.length);
        } else if (event.key === "Enter" && !isControl(event.target)) {
          go(menuItems[selected].key);
        }
      } else if (event.key === "Escape" || event.key === "Backspace") {
        event.preventDefault();
        go("menu");
      }
    };
    const onKeyUp = (event) => {
      if (event.key === " " && charging) {
        window.clearTimeout(chargeTimer.current);
        setCharging(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [started, screen, selected, panelOpen, charging, unleashed, go, select, start, play, release]);

  useGamepad(() => unlock("gamer"));

  useSwipe(
    () => {
      if (!started || screen === "menu") return;
      go(screenOrder[(screenOrder.indexOf(screen) + 1) % screenOrder.length]);
    },
    () => {
      if (!started || screen === "menu") return;
      const i = screenOrder.indexOf(screen);
      go(i === 0 ? "menu" : screenOrder[i - 1]);
    },
  );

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

  // 3D tilt with a moving glare on anything marked data-tilt (project covers, trophies).
  const resetTilt = () => {
    const el = tiltEl.current;
    if (!el) return;
    el.style.removeProperty("--rx");
    el.style.removeProperty("--ry");
    tiltEl.current = null;
  };
  const onPointerMove = (event) => {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    const el = event.target.closest?.("[data-tilt]");
    if (tiltEl.current && tiltEl.current !== el) resetTilt();
    if (!el) return;
    tiltEl.current = el;
    const r = el.getBoundingClientRect();
    const px = (event.clientX - r.left) / r.width;
    const py = (event.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${((0.5 - py) * 10).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 14).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
  };

  const toggleSound = () => {
    const next = !sound;
    if (next && !enableAudio()) return;
    soundRef.current = next;
    setSound(next);
    try { localStorage.setItem("kaiho-sound", next ? "1" : "0"); } catch { /* Session only. */ }
    if (next) sfx.select();
  };

  const tapFigure = () => {
    const now = Date.now();
    taps.current = [...taps.current.filter((t) => now - t < 1200), now];
    if (taps.current.length >= 3) {
      taps.current = [];
      release();
    }
  };

  const back = () => go("menu");
  const current = menuItems[selected];
  const screenProps = { onBack: back, onEvent: onScreenEvent };

  return (
    <div
      className={`kh${unleashed ? " kh-unleashed" : ""}${charging ? " kh-charging" : ""}`}
      onPointerMove={onPointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="kh-speed" aria-hidden="true" />
      <Embers boost={unleashed} />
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
          <button
            type="button"
            className="kh-icon-btn"
            onClick={() => setPanelOpen(true)}
            aria-label={`Achievements, ${unlocked.size} of ${achievementDefs.length} unlocked`}
          >
            <FiAward aria-hidden="true" />
            <span>{unlocked.size}/{achievementDefs.length}</span>
          </button>
          <button
            type="button"
            className="kh-icon-btn"
            onClick={toggleSound}
            aria-pressed={sound}
            aria-label={sound ? "Turn sound off" : "Turn sound on"}
            data-goatcounter-click="kaiho-sound"
          >
            {sound ? <FiVolume2 aria-hidden="true" /> : <FiVolumeX aria-hidden="true" />}
          </button>
          <CvButton onDownload={() => onScreenEvent("cv")} />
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
                  onMouseEnter={() => select(index)}
                  onFocus={() => select(index)}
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

            <div ref={stageRef} className="kh-stage">
              <div className="kh-aura" aria-hidden="true" />
              <img className="kh-figure" src={avatar} alt="" onClick={tapFigure} draggable="false" />
              <span className="kh-stage-kanji" aria-hidden="true">ビモ</span>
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
        {screen === "profile" && <Profile {...screenProps} />}
        {screen === "missions" && <Missions {...screenProps} />}
        {screen === "arsenal" && <Arsenal {...screenProps} />}
        {screen === "certified" && <Certified {...screenProps} />}
        {screen === "contact" && <Contact {...screenProps} />}
      </main>

      <footer className="kh-bottom" aria-hidden="true">
        <span className="kh-keys">
          <span><kbd>↑↓</kbd>Select</span>
          {screen === "menu" ? <span><kbd>⏎</kbd>Confirm</span> : <span><kbd>Esc</kbd>Back</span>}
          <span><kbd>1-5</kbd>Jump</span>
          {screen === "menu" && <span><kbd>␣</kbd>Hold ???</span>}
        </span>
      </footer>

      {charging && (
        <div className="kh-charge" aria-hidden="true">
          <span>集中</span>
          <i />
        </div>
      )}
      {unleashed && (
        <>
          <div className="kh-flash" aria-hidden="true" />
          <div className="kh-slam" aria-hidden="true">解放</div>
        </>
      )}

      <div className="kh-toasts" role="status" aria-live="polite">
        {toasts.map((toast) => (
          <div key={toast.key} className="kh-toast">
            <span className="kh-medal" aria-hidden="true">{toast.def.jp}</span>
            <span>
              <em>Achievement unlocked · 実績解除</em>
              <strong>{toast.def.title}</strong>
              <span>{toast.def.desc}</span>
            </span>
          </div>
        ))}
      </div>

      {panelOpen && <AchievementsPanel unlocked={unlocked} onClose={() => setPanelOpen(false)} />}
      {wiping && <div className="kh-wipe" aria-hidden="true" />}
      {intro && (
        <div className="kh-intro" aria-hidden="true">
          <span>始動</span>
        </div>
      )}
      {!started && <StartScreen onStart={start} />}
    </div>
  );
}
