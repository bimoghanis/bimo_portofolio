import { useRef, useState } from "react";
import PropTypes from "prop-types";
import useScrollReveal from "../hooks/useScrollReveal";
import { FiArrowUpRight, FiArrowRight, FiX, FiDatabase, FiCpu, FiGlobe, FiSmartphone, FiFileText } from "react-icons/fi";

import { projects } from "../data/projects";

const categoryIcons = {
  Data: FiDatabase,
  "Machine Learning": FiCpu,
  Web: FiGlobe,
  Mobile: FiSmartphone,
};

const CategoryLabel = ({ category }) => {
  const Icon = categoryIcons[category];
  return (
    <span className="inline-flex items-center gap-1.5">
      {Icon && <Icon aria-hidden="true" />}
      {category}
    </span>
  );
};

CategoryLabel.propTypes = { category: PropTypes.string.isRequired };

const filters = ["All", "Web", "Data", "Machine Learning", "Mobile", "Bootcamp"];

/* Accent taken from a project screenshot: the most saturated pixel of a 24x24 thumbnail,
   darkened for light mode or lightened for dark mode so text stays readable. */
const colorCache = new Map();
const readDominantColor = (src) =>
  new Promise((resolve) => {
    if (colorCache.has(src)) return resolve(colorCache.get(src));
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 24;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;
        let best = null;
        let bestScore = -1;
        for (let i = 0; i < data.length; i += 4) {
          const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max ? (max - min) / max : 0;
          const val = max / 255;
          const score = sat * 1.4 + val * 0.3;
          if (score > bestScore) {
            bestScore = score;
            best = [r, g, b];
          }
        }
        const result = bestScore >= 0.35 ? best : null;
        colorCache.set(src, result);
        resolve(result);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });

const toReadableAccent = ([r, g, b], dark) => {
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const adjust = (v) => {
    if (dark) return Math.round(lum < 0.55 ? v + (255 - v) * 0.35 : v);
    return Math.round(lum > 0.4 ? v * 0.55 : v);
  };
  return `rgb(${adjust(r)}, ${adjust(g)}, ${adjust(b)})`;
};

const linkStyle =
  "link-grow inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--text-main)]";

const ProjectActions = ({ project, onCaseStudy }) => {
  const hasDemo = project.demo && project.demo !== "#";
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      {project.caseStudy && (
        <button type="button" onClick={onCaseStudy} className="clay-button-primary px-4 py-2 text-sm font-medium">
          Case Study
        </button>
      )}
      {hasDemo && (
        <a data-goatcounter-click={`project-demo-${project.title}`} href={project.demo} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          {project.caseStudy && project.actionLabel === "Case Study" ? "Source materials" : project.actionLabel} <FiArrowUpRight className="text-xs" aria-hidden="true" />
        </a>
      )}
      {project.github && (
        <a data-goatcounter-click={`project-github-${project.title}`} href={project.github} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          GitHub <FiArrowUpRight className="text-xs" aria-hidden="true" />
        </a>
      )}
      {project.docs?.map((doc) => (
        <a data-goatcounter-click={`project-doc-${project.title}-${doc.label}`} key={doc.href} href={doc.href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          <FiFileText aria-hidden="true" />
          {doc.label}
          <FiArrowUpRight className="text-xs" aria-hidden="true" />
        </a>
      ))}
      {!project.github && !hasDemo && !project.caseStudy && !project.docs && (
        <span className="font-mono text-xs text-[var(--text-muted)]">Private project</span>
      )}
    </div>
  );
};

ProjectActions.propTypes = {
  project: PropTypes.object.isRequired,
  onCaseStudy: PropTypes.func.isRequired,
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [activeInsight, setActiveInsight] = useState("quality");
  const [showAll, setShowAll] = useState(false);
  const revealRef = useScrollReveal();
  const sectionRef = useRef(null);
  const hoverToken = useRef(0);

  /* "All" opens on the featured projects; the rest sit behind "Show all". Other filters list everything they match. */
  const matchingProjects =
    activeFilter === "All"
      ? [...projects].sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99))
      : activeFilter === "Bootcamp"
        ? projects.filter((project) => project.bootcamp)
        : projects.filter((project) => project.category === activeFilter);
  const isCollapsed = activeFilter === "All" && !showAll;
  const filteredProjects = isCollapsed ? matchingProjects.filter((project) => project.featured) : matchingProjects;
  const hiddenCount = matchingProjects.length - filteredProjects.length;
  const activeProject = filteredProjects[Math.min(activeIndex, filteredProjects.length - 1)];

  const openCaseStudy = (project) => {
    setActiveCaseStudy(project);
    setActiveInsight("quality");
  };

  const clearAccent = () => {
    hoverToken.current += 1;
    const el = sectionRef.current;
    if (!el) return;
    el.style.removeProperty("--accent-main");
  };

  const showProject = async (index) => {
    setActiveIndex(index);
    const project = filteredProjects[index];
    if (!project?.image) return;
    const token = ++hoverToken.current;
    const rgb = await readDominantColor(project.image);
    const el = sectionRef.current;
    if (!el || token !== hoverToken.current) return;
    if (!rgb) {
      clearAccent();
      return;
    }
    const dark = document.documentElement.classList.contains("dark");
    el.style.setProperty("--accent-main", toReadableAccent(rgb, dark));
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-12 text-[var(--text-main)] transition-colors duration-200 md:py-16"
    >
      <div ref={revealRef} className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="reveal mb-8 grid gap-3 lg:grid-cols-[200px_1fr] lg:gap-8">
          <p className="font-mono text-xs font-semibold uppercase leading-6 tracking-[0.12em] text-[var(--text-soft)]">
            <span className="text-[var(--accent-main)]">02</span> — Projects
          </p>

          <div className="flex flex-col gap-7">
            <div>
              <h2 className="text-[clamp(2.25rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.022em] text-[var(--text-main)]">
                Featured Projects
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
                Data analysis, machine learning, web, and mobile work. Most entries link to a notebook, report, or live site.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={activeFilter === filter}
                  onClick={() => {
                    setActiveFilter(filter);
                    setActiveIndex(0);
                    setShowAll(false);
                    clearAccent();
                  }}
                  className={`text-base transition-colors duration-200 ${
                    activeFilter === filter
                      ? "font-medium text-[var(--text-main)] underline decoration-[var(--accent-main)] decoration-2 underline-offset-[6px]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* List + preview */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-14">
          <ol className="border-t border-[var(--border-main)]" onMouseLeave={clearAccent}>
            {filteredProjects.map((project, index) => {
              const isActive = activeProject === project;
              return (
                <li
                  key={`${project.title}-${activeFilter}`}
                  className="reveal border-b border-[var(--border-main)]"
                  data-delay={(index % 6) * 60}
                >
                  <button
                    type="button"
                    onMouseEnter={() => showProject(index)}
                    onFocus={() => showProject(index)}
                    onClick={() => showProject(index)}
                    aria-current={isActive ? "true" : undefined}
                    className="group grid w-full grid-cols-[40px_minmax(0,1fr)_auto] items-baseline gap-3 py-6 text-left"
                  >
                    <span className="font-mono text-xs text-[var(--text-muted)]">{String(index + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span
                        className={`block font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.022em] transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:translate-x-1.5 ${
                          isActive ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"
                        }`}
                      >
                        {project.title}
                      </span>
                      <span className="mt-2 hidden flex-wrap items-center gap-x-3 font-mono text-xs text-[var(--text-muted)] lg:flex">
                        <span className="text-[var(--accent-main)]"><CategoryLabel category={project.category} /></span>
                        <span>{project.bootcamp ? `Data Scientist Bootcamp · ${project.date}` : project.date}</span>
                      </span>
                    </span>
                    <FiArrowRight
                      className={`hidden self-center text-xl text-[var(--accent-main)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block ${
                        isActive ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Mobile: details inline */}
                  <div className="grid gap-4 pb-6 pl-[48px] lg:hidden">
                    {project.image && (
                      <img src={project.image} alt={`${project.title} cover`} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-[var(--border-main)] object-cover" />
                    )}
                    <p className="flex items-center gap-2 font-mono text-xs text-[var(--accent-main)]"><CategoryLabel category={project.category} /> · {project.bootcamp ? `Data Scientist Bootcamp, Digital Skola · ${project.date}` : project.date}</p>
                    <p className="text-base leading-relaxed text-[var(--text-muted)]">{project.description}</p>
                    <ProjectActions project={project} onCaseStudy={() => openCaseStudy(project)} />
                  </div>
                </li>
              );
            })}
            {(hiddenCount > 0 || (activeFilter === "All" && showAll)) && (
              <li className="pt-8">
                <button
                  type="button"
                  onClick={() => {
                    if (showAll) sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    setShowAll(!showAll);
                    setActiveIndex(0);
                    clearAccent();
                  }}
                  aria-expanded={showAll}
                  className="clay-button bg-[var(--bg-main)] px-6 py-3 text-sm font-medium text-[var(--text-soft)]"
                >
                  {showAll ? "Show featured only" : `Show all ${matchingProjects.length} projects`}
                </button>
              </li>
            )}
          </ol>

          {/* Desktop: sticky preview of the hovered project */}
          {activeProject && (
            <aside key={activeProject.title} className="fade-swap sticky top-28 hidden lg:block" aria-live="polite">
              {activeProject.image ? (
                <img
                  src={activeProject.image}
                  alt={`${activeProject.title} cover`}
                  className="aspect-[16/10] w-full rounded-2xl border border-[var(--border-main)] bg-[var(--bg-soft)] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.015]"
                />
              ) : (
                <div className="grid aspect-[16/10] w-full place-items-center rounded-2xl border border-[var(--border-main)] bg-[var(--bg-soft)] text-xs text-[var(--text-muted)]">
                  No image provided
                </div>
              )}
              <p className="mt-5 flex gap-4 font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--accent-main)]"><CategoryLabel category={activeProject.category} /></span>
                <span>{activeProject.date}</span>
                {activeProject.bootcamp && <span>Data Scientist Bootcamp, Digital Skola</span>}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">{activeProject.description}</p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--text-soft)]">
                {activeProject.tech.join("  /  ")}
              </p>
              <div className="mt-6">
                <ProjectActions project={activeProject} onCaseStudy={() => openCaseStudy(activeProject)} />
              </div>
            </aside>
          )}
        </div>

        {activeCaseStudy && (
          <div
            className="fixed inset-0 z-[70] grid place-items-center bg-[var(--bg-overlay)] px-5 py-8 backdrop-blur-sm"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setActiveCaseStudy(null);
            }}
          >
            <article
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-main)] bg-[var(--bg-main)] p-6 text-[var(--text-main)] shadow-2xl md:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-main)]">Case Study</p>
                  <h3 id="case-study-title" className="text-2xl font-semibold tracking-[-0.022em] md:text-3xl">{activeCaseStudy.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  aria-label="Close case study"
                  className="clay-button flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--bg-main)] text-lg text-[var(--text-soft)]"
                >
                  <FiX aria-hidden="true" />
                </button>
              </div>

              <img src={activeCaseStudy.image} alt="" className="mt-6 aspect-[16/10] w-full rounded-xl border border-[var(--border-main)] object-cover" />

              <div className="mt-7 grid gap-5">
                {[
                  ["Problem", activeCaseStudy.caseStudy.problem],
                  ["My role", activeCaseStudy.caseStudy.role],
                  ["Process", activeCaseStudy.caseStudy.process],
                  ["Result", activeCaseStudy.caseStudy.result],
                ].map(([label, copy]) => (
                  <div key={label}>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-main)]">{label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)] md:text-base">{copy}</p>
                  </div>
                ))}
              </div>

              {activeCaseStudy.caseStudy.insightViews && (
                <div className="mt-8 rounded-xl border border-[var(--border-main)] bg-[var(--bg-card-soft)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-main)]">Data snapshot</p>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">Switch views to see data quality or satisfaction by session.</p>
                    </div>
                    <div className="flex gap-2">
                      {[["quality", "Data quality"], ["satisfaction", "Sessions"]].map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setActiveInsight(key)}
                          className={`clay-pill px-3 py-1.5 text-xs font-medium ${activeInsight === key ? "border-transparent bg-[var(--accent-main)] text-[var(--text-inverted)]" : "bg-[var(--bg-main)] text-[var(--text-soft)]"}`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 space-y-4">
                    {activeCaseStudy.caseStudy.insightViews[activeInsight].map((insight) => (
                      <div key={insight.label}>
                        <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                          <span className="text-[var(--text-soft)]">{insight.label}</span>
                          <strong className="text-[var(--accent-main)]">{insight.value}</strong>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                          <div className="h-full rounded-full bg-[var(--accent-main)]" style={{ width: `${insight.percent}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-2">
                {activeCaseStudy.tech.map((item) => (
                  <span key={item} className="rounded-full border border-[var(--border-main)] px-3 py-1 font-mono text-xs text-[var(--text-soft)]">{item}</span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {activeCaseStudy.demo && activeCaseStudy.demo !== "#" && (
                  <a data-goatcounter-click={`project-demo-${activeCaseStudy.title}`} href={activeCaseStudy.demo} target="_blank" rel="noopener noreferrer" className="clay-button-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium">
                    Open source material <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {activeCaseStudy.github && (
                  <a data-goatcounter-click={`project-github-${activeCaseStudy.title}`} href={activeCaseStudy.github} target="_blank" rel="noopener noreferrer" className="clay-button inline-flex items-center gap-2 bg-[var(--bg-main)] px-4 py-2.5 text-sm font-medium text-[var(--text-soft)]">
                    View GitHub <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {activeCaseStudy.docs?.map((doc, index) => (
                  <a data-goatcounter-click={`project-doc-${activeCaseStudy.title}-${doc.label}`}
                    key={doc.href}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${index === 0 ? "clay-button-primary" : "clay-button bg-[var(--bg-main)] text-[var(--text-soft)]"} inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium`}
                  >
                    <FiFileText aria-hidden="true" /> {doc.label} <FiArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
