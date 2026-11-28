import { FiAward, FiMapPin, FiCalendar } from "react-icons/fi";
import {
  SiReact, SiNextdotjs, SiVite, SiTailwindcss, SiJavascript, SiTypescript,
  SiPython, SiPandas, SiNumpy, SiScikitlearn, SiPytorch, SiPostgresql,
  SiGit, SiFigma, SiDbeaver, SiHuggingface,
} from "react-icons/si";
import { TbSql, TbApi, TbTransform } from "react-icons/tb";

/* App/brand icon per skill. color: null means it follows the text color (brand marks that are too dark for dark mode). */
const skillIcons = {
  React: { Icon: SiReact, color: "#61DAFB" },
  "Next.js": { Icon: SiNextdotjs, color: null },
  Vite: { Icon: SiVite, color: "#646CFF" },
  "Tailwind CSS": { Icon: SiTailwindcss, color: "#06B6D4" },
  JavaScript: { Icon: SiJavascript, color: "#F0DB4F" },
  TypeScript: { Icon: SiTypescript, color: "#3178C6" },
  Python: { Icon: SiPython, color: "#3776AB" },
  Pandas: { Icon: SiPandas, color: null },
  NumPy: { Icon: SiNumpy, color: "#4D77CF" },
  "Scikit-learn": { Icon: SiScikitlearn, color: "#F7931E" },
  PyTorch: { Icon: SiPytorch, color: "#EE4C2C" },
  SQL: { Icon: TbSql, color: null },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  "Pentaho PDI": { Icon: TbTransform, color: "#1E88E5" },
  Git: { Icon: SiGit, color: "#F05032" },
  "REST API": { Icon: TbApi, color: null },
  Figma: { Icon: SiFigma, color: "#F24E1E" },
  DBeaver: { Icon: SiDbeaver, color: null },
  "Hugging Face": { Icon: SiHuggingface, color: "#FFB000" },
};
import useScrollReveal from "../hooks/useScrollReveal";

const About = () => {
  const revealRef = useScrollReveal();

  const skillGroups = [
    {
      title: "Frontend Development",
      skills: ["React", "Next.js", "Vite", "Tailwind CSS", "JavaScript", "TypeScript"],
    },
    {
      title: "Data & Machine Learning",
      skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "PyTorch", "SQL", "PostgreSQL"],
    },
    {
      title: "Tools & Workflow",
      skills: ["Pentaho PDI", "Git", "REST API", "Figma", "DBeaver", "Hugging Face"],
    },
  ];


  const education = [
    {
      title: "Telkom University",
      degree: "Bachelor of Computer Science in Informatics (S.Kom.)",
      duration: "Aug 2024 – 2026",
      location: "Bandung, West Java",
      badge: "GPA 3.71 / 4.00",
      badgeColor: "var(--success-main)",
      detail: "Coursework in software engineering, data analytics, artificial intelligence, and machine learning.",
    },
    {
      title: "Telkom University",
      degree: "Diploma in Software Engineering (A.Md.Kom.)",
      duration: "Aug 2021 – 2024",
      location: "Bandung, West Java",
      badge: "Cum Laude (GPA 3.87 / 4.00)",
      badgeColor: "var(--accent-main)",
      detail: "Focus on database systems, full-stack web, and mobile development.",
    },
    {
      title: "Data Scientist Bootcamp",
      degree: "Digital Skola · Batch 66",
      duration: "Sep 2026 – Dec 2026",
      location: "Online",
      badge: "In progress",
      badgeColor: "var(--accent-main)",
      detail: "Hands-on work in SQL, Python, Pandas, statistics, data visualization, and Looker Studio dashboards. Seven projects are listed under Projects.",
    },
  ];

  const highlights = [
    { icon: FiAward, label: "Academic Degree", value: "S.Kom. (Informatics)" },
    { icon: FiMapPin, label: "Location", value: "Jakarta, Indonesia" },
  ];


  return (
    <section
      id="about"
      className="relative py-12 text-[var(--text-main)] transition-colors duration-300 md:py-16"
    >
      <div ref={revealRef} className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        {/* Section Header */}
        <div className="reveal mb-8 grid gap-3 lg:grid-cols-[200px_1fr] lg:gap-8">
          <p className="font-mono text-xs font-semibold uppercase leading-6 tracking-[0.12em] text-[var(--text-soft)]">
            <span className="text-[var(--accent-main)]">03</span> — About me
          </p>
          <div>
            <h2 className="max-w-4xl text-[clamp(2.25rem,4.6vw,3.6rem)] font-extrabold leading-[1.02] tracking-[-0.05em] text-[var(--text-main)] [text-wrap:balance]">
              I build practical data workflows and web products.
            </h2>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-[var(--text-muted)]">
              I’m aiming for junior Data Analyst, Data Engineer, BI, and software roles, where clean data and clear tools help a team move faster.
            </p>
          </div>
        </div>

        {/* Background + Skills */}
        <div className="grid gap-12 border-t border-[var(--border-main)] pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <div className="reveal" data-delay="100">
            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-main)]">Background & Focus</h3>

            <p className="mt-5 text-lg leading-relaxed text-[var(--text-muted)]">
              Most of my work is in data: migrating, validating, and documenting it so others can rely on it. On the side I build React interfaces and Python/ML projects. I care about clear handoffs, reproducible analysis, and tools people actually use.
            </p>

            <dl className="mt-8 border-t border-[var(--border-main)]">
              {highlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-4 border-b border-[var(--border-main)] py-4">
                    <Icon className="shrink-0 text-lg text-[var(--accent-main)]" aria-hidden="true" />
                    <dt className="w-36 shrink-0 text-sm text-[var(--text-muted)]">{item.label}</dt>
                    <dd className="m-0 text-base font-medium text-[var(--text-soft)]">{item.value}</dd>
                  </div>
                );
              })}
            </dl>
          </div>

          <div className="reveal" data-delay="200">
            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-main)]">Skills & Tools</h3>

            <div className="mt-6 space-y-7">
              {skillGroups.map((group) => (
                <div key={group.title}>
                  <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-main)]">{group.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => {
                      const icon = skillIcons[skill];
                      const Icon = icon?.Icon;
                      return (
                        <span
                          key={skill}
                          className="skill-glow inline-flex items-center gap-2 rounded-full border border-[var(--border-main)] bg-[var(--bg-main)] py-1.5 pl-2.5 pr-3.5 text-[15px] text-[var(--text-soft)] transition-[border-color,transform] duration-200 hover:-translate-y-0.5"
                        >
                          {Icon && (
                            <Icon
                              className="shrink-0 text-[17px]"
                              style={icon.color ? { color: icon.color } : undefined}
                              aria-hidden="true"
                            />
                          )}
                          {skill}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="mt-12">
          <h3 className="reveal mb-8 font-display text-3xl font-bold tracking-[-0.03em] text-[var(--text-main)]">Education & Degrees</h3>

          <ol className="border-t border-[var(--border-main)]">
            {education.map((edu, index) => (
              <li
                key={edu.degree}
                className="reveal grid gap-3 border-b border-[var(--border-main)] py-7 lg:grid-cols-[200px_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-8"
                data-delay={index * 150}
              >
                <div className="font-mono text-xs leading-6 text-[var(--text-muted)]">
                  <p className="flex items-center gap-1.5"><FiCalendar aria-hidden="true" />{edu.duration}</p>
                  <p className="flex items-center gap-1.5"><FiMapPin aria-hidden="true" />{edu.location}</p>
                </div>
                <div>
                  <h4 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-main)]">{edu.title}</h4>
                  <p className="mt-1.5 text-lg text-[var(--text-soft)]">{edu.degree}</p>
                  <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium" style={{ color: edu.badgeColor }}>
                    <span className="h-1.5 w-1.5 rounded-full" style={{ background: edu.badgeColor }} aria-hidden="true" />
                    {edu.badge}
                  </p>
                </div>
                <p className="text-base leading-relaxed text-[var(--text-muted)]">{edu.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default About;
