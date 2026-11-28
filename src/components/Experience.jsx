import { FiMapPin, FiCalendar, FiBriefcase } from "react-icons/fi";
import useScrollReveal from "../hooks/useScrollReveal";

const experiences = [
  {
    title: "Speech AI Evaluation Specialist (Freelance)",
    company: "RWS",
    duration: "Aug 2026 – Nov 2026",
    location: "Maidenhead, UK (Remote)",
    description: [
      "Evaluated AI-generated Indonesian speech and video dubbing side by side for accuracy, naturalness, lip-sync, and speaker consistency.",
      "Scored outputs against multi-dimension rubrics and wrote feedback used to train speech AI models.",
      "Scored 94/100 on QA audits (target 70), with 73% of audited submissions rated Exceptional.",
    ],
  },
  {
    title: "Web Developer (Freelance)",
    company: "ARGHA Co.",
    duration: "Dec 2025 – Apr 2026",
    location: "Depok, West Java",
    description: [
      "Designed the Aldiora Beauty Clinic website in Figma and built it with React and Vite, with WhatsApp-based booking.",
      "Deployed it on Vercel and set up the custom domain through GoDaddy.",
    ],
  },
  {
    title: "Freelance Data Management",
    company: "Direktorat PuTI Telkom University",
    duration: "Jul 2024 – Sep 2024",
    location: "Bandung, West Java",
    description: [
      "Extended the TUNC migration to the Surabaya and Purwokerto campuses, bringing an estimated 50M+ records into the central Bandung database.",
      "Administered new-student academic data for the Bandung campus with daily reporting to my supervisor.",
    ],
  },
  {
    title: "Data Management Division Internship",
    company: "Direktorat PuTI Telkom University",
    duration: "Jul 2023 – Jul 2024",
    location: "Bandung, West Java",
    description: [
      "Migrated 37.4M+ records across 124 tables for the Surabaya campus with Pentaho PDI ETL workflows.",
      "Inspected schemas and verified table relationships in DBeaver to keep data integrity during migration.",
    ],
  },
  {
    title: "Course Practicum Assistant",
    company: "Faculty of Applied Sciences, Telkom University",
    duration: "2022 – 2024",
    location: "Bandung, West Java",
    description: [
      "Ran lab sessions for 4 courses: Website Programming, Database Systems, Network Structure Installation, and Object-Based Programming.",
      "Prepared materials, assessed student work, and reached 95% satisfaction in lecturer and student evaluations.",
    ],
  },
];

const Experience = () => {
  const revealRef = useScrollReveal();

  return (
    <section
      id="experience"
      className="relative py-12 text-[var(--text-main)] transition-colors duration-200 md:py-16"
    >
      <div ref={revealRef} className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <div className="reveal mb-8 grid gap-3 lg:grid-cols-[200px_1fr] lg:gap-8">
          <p className="font-mono text-xs font-semibold uppercase leading-6 tracking-[0.12em] text-[var(--text-soft)]">
            <span className="text-[var(--accent-main)]">01</span> — Experience
          </p>
          <div>
            <h2 className="text-[clamp(2.25rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.022em] text-[var(--text-main)]">
              Professional Experience
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
              From migrating 50M+ records to evaluating speech AI.
            </p>
          </div>
        </div>

        <ol className="border-t border-[var(--border-main)]">
          {experiences.map((exp, index) => (
            <li
              key={exp.title}
              className="reveal group grid gap-3 border-b border-[var(--border-main)] py-8 lg:grid-cols-[200px_minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-8"
              data-delay={index * 120}
            >
              <div className="font-mono text-sm leading-7 text-[var(--text-muted)]">
                <p className="flex items-center gap-1.5"><FiCalendar aria-hidden="true" />{exp.duration}</p>
                <p className="flex items-center gap-1.5">
                  <FiMapPin aria-hidden="true" />
                  {exp.location}
                </p>
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold leading-snug tracking-[-0.022em] text-[var(--text-main)] transition-colors duration-300 group-hover:text-[var(--accent-main)]">
                  {exp.title}
                </h3>
                <p className="mt-1.5 flex items-center gap-2 text-base text-[var(--text-muted)]"><FiBriefcase className="shrink-0 text-sm" aria-hidden="true" />{exp.company}</p>
              </div>

              <ul className="space-y-3 text-base leading-relaxed text-[var(--text-soft)]">
                {exp.description.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-[var(--accent-main)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
