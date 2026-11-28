import { FiAward, FiMapPin, FiCalendar, FiChevronDown, FiArrowUpRight, FiGlobe } from "react-icons/fi";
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
      detail: "Hands-on work in SQL, Python, Pandas, statistics, data visualization, and Looker Studio dashboards. Eight projects are listed under Projects.",
      /* Weekly Learning Progress Review posts on LinkedIn (each post carries that week's slides). */
      reviews: [
        { week: 1, topic: "Data science foundations & databases", post: "https://www.linkedin.com/posts/bimo-ghanis-surya-putra-wibowo_digital-skola-data-science-pb1-ugcPost-7514713815024943104-N7Ar/" },
        { week: 2, topic: "SQL with PostgreSQL", post: "https://www.linkedin.com/posts/bimo-ghanis-surya-putra-wibowo_data-scientist-lpr-week-2-digital-skola-ugcPost-7517186357081935873-LeFo/" },
        { week: 3, topic: "Git, GitHub & Python basics", post: "https://www.linkedin.com/posts/bimo-ghanis-surya-putra-wibowo_lpr-week-3-digital-skola-data-science-bootcamp-ugcPost-7520113686972104704-Zhg8/" },
        { week: 4, topic: "Python functions & NumPy", post: "https://www.linkedin.com/posts/bimo-ghanis-surya-putra-wibowo_lpr-week-4-data-scientist-digital-skola-ugcPost-7522335680614825985-Rd7E/" },
        { week: 5, topic: "Data manipulation with Pandas", post: "https://www.linkedin.com/posts/bimo-ghanis-surya-putra-wibowo_lpr-data-scientist-digital-skola-week-5-ugcPost-7524756385495080960-MG-x/" },
        { week: 6, topic: "Data wrangling & basic statistics", post: "https://www.linkedin.com/posts/bimo-ghanis-surya-putra-wibowo_lpr-week-6-digital-skola-data-scientist-botocamp-ugcPost-7527400425830936576-bsWV/" },
        { week: 7, topic: "Hypothesis testing & data visualization", post: "https://www.linkedin.com/posts/bimo-ghanis-surya-putra-wibowo_lpr-week-7-digital-skola-data-scientist-bootcamp-ugcPost-7529903984812417024-wBx2/" },
      ],
    },
    {
      title: "AI Agent for Data Analysis",
      degree: "Hacktiv8 × IBM SkillsBuild · Mini bootcamp",
      duration: "Jun 2026",
      location: "Online",
      badge: "Final score 92.35 / 100",
      badgeColor: "var(--success-main)",
      detail: "Three live evening sessions (9 hours) on building and using AI agents for data analysis, finished with a graded final project.",
    },
  ];

  const highlights = [
    { icon: FiAward, label: "Academic Degree", value: "S.Kom. (Informatics)" },
    { icon: FiMapPin, label: "Location", value: "Jakarta, Indonesia" },
    { icon: FiGlobe, label: "English", value: "EPrT 527 · Telkom University, 2026" },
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
              I’m looking for Data Analyst, Data Engineer, BI, and software roles, where clean data helps a team make decisions faster.
            </p>
          </div>
        </div>

        {/* Background + Skills */}
        <div className="grid gap-12 border-t border-[var(--border-main)] pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-16">
          <div className="reveal" data-delay="100">
            <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--text-main)]">Background & Focus</h3>

            <p className="mt-5 text-lg leading-relaxed text-[var(--text-muted)]">
              Most of my work is in data: migrating, validating, and documenting it so others can rely on it. On the side I build React interfaces and Python/ML projects. I care about handoffs: documentation and analysis that someone else can rerun without asking me.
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
                <div>
                  <p className="text-base leading-relaxed text-[var(--text-muted)]">{edu.detail}</p>
                  {edu.reviews && (
                    <details className="group mt-4">
                      <summary className="flex cursor-pointer list-none items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-main)] [&::-webkit-details-marker]:hidden">
                        <FiChevronDown className="transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                        Weekly learning reviews ({edu.reviews.length})
                      </summary>
                      <ol className="mt-3 border-t border-[var(--border-main)]">
                        {edu.reviews.map((review) => (
                          <li key={review.week} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-[var(--border-main)] py-2.5 text-[15px]">
                            <span className="w-12 shrink-0 font-mono text-xs text-[var(--text-muted)]">Week {review.week}</span>
                            <span className="min-w-0 flex-1 text-[var(--text-soft)]">{review.topic}</span>
                            <span className="text-sm">
                              <a data-goatcounter-click={`lpr-post-week-${review.week}`} href={review.post} target="_blank" rel="noopener noreferrer" className="link-grow inline-flex items-center gap-1 text-[var(--accent-main)]">View post<FiArrowUpRight aria-hidden="true" /></a>
                            </span>
                          </li>
                        ))}
                      </ol>
                    </details>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default About;
