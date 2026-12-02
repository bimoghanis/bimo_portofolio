import { useEffect, useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import { FiArrowUpRight, FiArrowLeft } from "react-icons/fi";
import { experiences } from "../../data/experience";
import { projects } from "../../data/projects";
import { visibleCertificates, issuerMark, formatCertificateDate } from "../../data/certificates";
import { education, skillGroups } from "../../data/profile";
import { mailtoLink, whatsappLink, linkedinLink, githubLink, cvFiles, email } from "../../data/contact";
import Decode from "./Decode";

/* Formal kanji numerals, as used for chapter numbers */
const kanjiNumerals = ["壱", "弐", "参", "肆", "伍", "陸", "漆", "捌", "玖", "拾"];
const numeral = (index) => kanjiNumerals[index] ?? String(index + 1).padStart(2, "0");

/* Up/down arrows move through a list while a screen is open */
function useListKeys(length, setIndex) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setIndex((index) => (index + 1) % length);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setIndex((index) => (index - 1 + length) % length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [length, setIndex]);
}

/* Tell the shell which item is in view (for achievements); changes after the first also make the select sound */
function useReportItem(onEvent, type, value) {
  const first = useRef(true);
  useEffect(() => {
    onEvent(type, value);
    if (first.current) first.current = false;
    else onEvent("select");
  }, [onEvent, type, value]);
}

/* On narrow screens the detail panel sits under the list, so bring it into view after a tap */
function useRevealPanel(index) {
  const panelRef = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(max-width: 1023px)").matches) {
      panelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [index]);
  return panelRef;
}

export function ScreenHead({ title, sub, onBack }) {
  const headingRef = useRef(null);
  useEffect(() => headingRef.current?.focus({ preventScroll: true }), []);
  return (
    <header>
      <button type="button" className="kh-back" onClick={onBack} data-goatcounter-click="kaiho-back">
        <FiArrowLeft aria-hidden="true" /> 戻る · MENU
      </button>
      <div className="kh-screen-head">
        <h1 ref={headingRef} tabIndex={-1} className="kh-title"><Decode text={title} /></h1>
        <p className="kh-sub">{sub}</p>
      </div>
    </header>
  );
}

ScreenHead.propTypes = {
  title: PropTypes.string.isRequired,
  sub: PropTypes.string.isRequired,
  onBack: PropTypes.func.isRequired,
};

function ExternalButton({ href, children, blaze = false, download, track }) {
  const external = /^https?:/.test(href);
  return (
    <a
      href={href}
      className={`kh-btn ${blaze ? "kh-btn-blaze" : "kh-btn-ghost"}`}
      data-goatcounter-click={track}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download } : {})}
    >
      <span>{children}</span>
    </a>
  );
}

ExternalButton.propTypes = {
  href: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
  blaze: PropTypes.bool,
  download: PropTypes.string,
  track: PropTypes.string,
};

export function Missions({ onBack, onEvent }) {
  const [index, setIndex] = useState(0);
  useListKeys(experiences.length, setIndex);
  useReportItem(onEvent, "mission", index);
  const panelRef = useRevealPanel(index);
  const job = experiences[index];

  return (
    <section className="kh-screen" aria-labelledby="kh-missions">
      <ScreenHead title="Missions" sub={`任務 · ${experiences.length} ROLES`} onBack={onBack} />
      <div className="kh-split">
        <div className="kh-list" role="list">
          {experiences.map((item, i) => (
            <button
              key={`${item.company}-${item.title}`}
              type="button"
              role="listitem"
              className="kh-row"
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              onMouseEnter={() => setIndex(i)}
            >
              <span className="kh-num" aria-hidden="true">{numeral(i)}</span>
              <span>
                <strong>{item.title}</strong>
                <span className="kh-meta">{item.company} · {item.duration}</span>
              </span>
            </button>
          ))}
        </div>

        <article key={index} ref={panelRef} className="kh-panel" aria-live="polite">
          <p className="kh-label">Mission {numeral(index)}</p>
          <h2 id="kh-missions" className="mt-2">{job.title}</h2>
          <p className="kh-panel-meta">{job.company} · {job.duration} · {job.location}</p>
          <p className="kh-label mt-6">Objectives cleared</p>
          <ul className="kh-objectives">
            {job.description.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

Missions.propTypes = { onBack: PropTypes.func.isRequired, onEvent: PropTypes.func.isRequired };

const arsenalFilters = [
  { key: "All", label: "All", test: () => true },
  { key: "Data", label: "Data", test: (p) => p.category === "Data" },
  { key: "Machine Learning", label: "ML", test: (p) => p.category === "Machine Learning" },
  { key: "Web", label: "Web", test: (p) => p.category === "Web" },
  { key: "Mobile", label: "Mobile", test: (p) => p.category === "Mobile" },
  { key: "Bootcamp", label: "Bootcamp", test: (p) => p.bootcamp },
];

/* Featured projects first, then the rest in their usual order */
const orderedProjects = [...projects].sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99));

export function Arsenal({ onBack, onEvent }) {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState(0);
  const list = useMemo(() => orderedProjects.filter(arsenalFilters.find((f) => f.key === filter).test), [filter]);
  useListKeys(list.length, setIndex);
  const panelRef = useRevealPanel(index);
  const project = list[Math.min(index, list.length - 1)];
  useReportItem(onEvent, "project", project.title);
  const links = [
    project.demo && project.demo !== "#" ? { label: project.actionLabel ?? "Open", href: project.demo } : null,
    project.github ? { label: "GitHub", href: project.github } : null,
    ...(project.docs ?? []).map((doc) => ({ label: doc.label, href: doc.href })),
  ].filter(Boolean);

  return (
    <section className="kh-screen" aria-labelledby="kh-arsenal">
      <ScreenHead title="Arsenal" sub={`武器庫 · ${projects.length} PROJECTS`} onBack={onBack} />
      <div className="kh-tabs" role="group" aria-label="Filter projects">
        {arsenalFilters.map((f) => (
          <button
            key={f.key}
            type="button"
            className="kh-tab"
            aria-pressed={filter === f.key}
            onClick={() => {
              setFilter(f.key);
              setIndex(0);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="kh-split">
        <div className="kh-list kh-scroll" role="list">
          {list.map((item, i) => (
            <button
              key={item.title}
              type="button"
              role="listitem"
              className="kh-row"
              aria-current={i === index ? "true" : undefined}
              onClick={() => setIndex(i)}
              onMouseEnter={() => setIndex(i)}
            >
              <span className="kh-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <strong>{item.title}</strong>
                <span className="kh-meta">
                  {item.category}
                  {item.bootcamp ? " · Bootcamp" : ""} · {item.date}
                </span>
              </span>
            </button>
          ))}
        </div>

        <article key={project.title} ref={panelRef} className="kh-panel" aria-live="polite">
          {project.image && (
            <div className="kh-cover" data-tilt>
              <img src={project.image} alt={`${project.title} cover`} />
            </div>
          )}
          <h2 id="kh-arsenal">{project.title}</h2>
          <p className="kh-panel-meta">
            {project.category} · {project.date}
            {project.bootcamp ? " · Data Scientist Bootcamp, Digital Skola" : ""}
          </p>
          <p className="mt-4">{project.description}</p>
          <div className="kh-chips">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          {links.length > 0 && (
            <div className="kh-links">
              {links.map((link, i) => (
                <ExternalButton key={link.href} href={link.href} blaze={i === 0} track={`kaiho-project-${project.title}-${link.label}`}>
                  {link.label} <FiArrowUpRight aria-hidden="true" style={{ display: "inline" }} />
                </ExternalButton>
              ))}
            </div>
          )}
          {project.caseStudy && (
            <dl className="kh-case">
              <p className="kh-label mt-4">Case file</p>
              {[
                ["Problem", project.caseStudy.problem],
                ["Role", project.caseStudy.role],
                ["Process", project.caseStudy.process],
                ["Result", project.caseStudy.result],
              ]
                .filter(([, text]) => text)
                .map(([label, text]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
            </dl>
          )}
        </article>
      </div>
    </section>
  );
}

Arsenal.propTypes = { onBack: PropTypes.func.isRequired, onEvent: PropTypes.func.isRequired };

export function Certified({ onBack, onEvent }) {
  return (
    <section className="kh-screen" aria-labelledby="kh-certified">
      <ScreenHead title="Certified" sub={`資格 · ${visibleCertificates.length} UNLOCKED`} onBack={onBack} />
      <h2 id="kh-certified" className="sr-only">Certificates</h2>
      <div className="kh-trophies">
        {visibleCertificates.map((cert, i) => (
          <a
            key={cert.title}
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="kh-trophy"
            data-tilt
            onClick={() => onEvent("cert")}
            style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}
            data-goatcounter-click={`kaiho-certificate-${cert.title}`}
          >
            <span className="kh-medal" aria-hidden="true">{issuerMark(cert.organizer)}</span>
            <span>
              <strong>{cert.title}</strong>
              <span>
                {cert.organizer} · {formatCertificateDate(cert.date)} · Verify ↗
              </span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

Certified.propTypes = { onBack: PropTypes.func.isRequired, onEvent: PropTypes.func.isRequired };

export function Profile({ onBack }) {
  return (
    <section className="kh-screen" aria-labelledby="kh-profile">
      <ScreenHead title="Profile" sub="人物 · CHARACTER SHEET" onBack={onBack} />
      <div className="kh-profile">
        <div>
          <h2 id="kh-profile" className="kh-label">Background</h2>
          <p className="kh-lead mt-3">
            Most of my work is in data: migrating, validating, and documenting it so others can rely on it. On the side I build React
            interfaces and Python/ML projects. I care about handoffs: documentation and analysis that someone else can rerun without
            asking me.
          </p>
          <dl className="kh-facts">
            <div><dt>Degree</dt><dd>S.Kom. (Informatics), Telkom University</dd></div>
            <div><dt>Base</dt><dd>Jakarta, Indonesia</dd></div>
            <div><dt>English</dt><dd>EPrT 527 · Telkom University, 2026</dd></div>
            <div><dt>Status</dt><dd>Open to data analyst, data engineer, BI and software roles</dd></div>
          </dl>
          <p className="kh-label mt-8">Skills</p>
          {skillGroups.map((group) => (
            <div key={group.title} className="mt-3">
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--kh-dim)]">{group.title}</p>
              <div className="kh-chips mt-2">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div>
          <p className="kh-label">Training</p>
          <div className="kh-edu">
            {education.map((edu) => (
              <article key={edu.degree}>
                <h3>{edu.title}</h3>
                <p>{edu.degree}</p>
                <p>{edu.duration} · {edu.location}</p>
                <b>{edu.badge}</b>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

Profile.propTypes = { onBack: PropTypes.func.isRequired, onEvent: PropTypes.func };

export function Contact({ onBack, onEvent }) {
  const channels = [
    { label: "Email", note: email, href: mailtoLink },
    { label: "WhatsApp", note: "Chat directly", href: whatsappLink },
    { label: "LinkedIn", note: "Bimo Ghanis Surya Putra Wibowo", href: linkedinLink },
    { label: "GitHub", note: "github.com/bimoghanis", href: githubLink },
  ];
  return (
    <section className="kh-screen kh-contact" aria-labelledby="kh-contact">
      <ScreenHead title="Contact" sub="連絡 · 一緒に働きましょう" onBack={onBack} />
      <h2 id="kh-contact" className="kh-lead max-w-xl">
        Open to data analyst, data engineer, BI, and software roles. If you have a role or a data problem in mind, send a message.
      </h2>
      <div className="kh-contact-grid">
        {channels.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            data-goatcounter-click={`kaiho-contact-${channel.label.toLowerCase()}`}
            onClick={() => onEvent("contact")}
            {...(/^https?:/.test(channel.href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span>
              {channel.label}
              <small>{channel.note}</small>
            </span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
        {cvFiles.map((cv) => (
          <a key={cv.download} href={cv.file} download={cv.download} onClick={() => onEvent("cv")} data-goatcounter-click={`cv-download-${cv.download}`}>
            <span>
              {cv.label}
              <small>PDF download</small>
            </span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

Contact.propTypes = { onBack: PropTypes.func.isRequired, onEvent: PropTypes.func.isRequired };
