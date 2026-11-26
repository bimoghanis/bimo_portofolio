import Portrait from "../assets/bimo-portrait.webp";
import bgLogo from "../assets/bg-logo.png";
import useScrollReveal from "../hooks/useScrollReveal";
import { FiArrowRight } from "react-icons/fi";
import PropTypes from "prop-types";
import useCountUp from "../hooks/useCountUp";

const stats = [
  { value: 1, suffix: "+", label: "Years of experience" },
  { value: 50, suffix: "M+", label: "Records migrated" },
  { text: "S.Kom.", label: "Informatics, Telkom University" },
];

const headline = [
  { word: "Junior" },
  { word: "Data" },
  { word: "&" },
  { word: "Software", accent: true },
  { word: "Engineer.", accent: true },
];

const StatValue = ({ value, suffix, text }) => {
  const { count, countRef } = useCountUp(value ?? 0, 1600);
  if (text) return <span>{text}</span>;
  return (
    <span ref={countRef}>
      {count}
      {suffix}
    </span>
  );
};

StatValue.propTypes = {
  value: PropTypes.number,
  suffix: PropTypes.string,
  text: PropTypes.string,
};

const Hero = () => {
  const revealRef = useScrollReveal();

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-4 pt-32 text-[var(--text-main)] transition-colors duration-200 md:pt-40"
    >
      {/* Giant, barely-there logo behind the hero so the white page doesn't feel empty */}
      <span
        className="hero-watermark pointer-events-none absolute left-1/2 top-24 h-[min(62vw,620px)] w-[min(82vw,820px)] bg-[var(--text-main)]"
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
      <div ref={revealRef} className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          {/* Portrait */}
          <div className="reveal w-[180px] sm:w-[220px] md:w-[250px]" data-delay="50">
            <img
              src={Portrait}
              alt="Portrait of Bimo Ghanis"
              width="860"
              height="873"
              className="hero-portrait block h-auto w-full select-none"
              draggable="false"
            />
          </div>

          <h1
            className="mt-8 text-[clamp(2.75rem,6.4vw,5.75rem)] font-bold leading-[0.96] tracking-[-0.045em] text-[var(--text-main)] [text-wrap:balance]"
            aria-label="Junior Data & Software Engineer."
          >
            {headline.map((item, index) => (
              <span key={item.word} aria-hidden="true">
                <span
                  className={`word-rise ${item.accent ? "text-[var(--accent-main)]" : ""}`}
                  style={{ animationDelay: `${180 + index * 90}ms` }}
                >
                  {item.word}
                </span>
                {index < headline.length - 1 ? " " : ""}
              </span>
            ))}
          </h1>

          <p
            className="reveal mt-7 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]"
            data-delay="220"
          >
            I work across data migration, ETL, analysis, and React, turning messy data into systems people can use.
          </p>

          <div className="reveal mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4" data-delay="300">
            <a
              href="#contact"
              className="clay-button-primary inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-semibold"
            >
              Get in Touch
            </a>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--text-main)]"
            >
              View my work
              <FiArrowRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Stats */}
        <dl className="reveal mx-auto mt-20 grid max-w-5xl border-t border-[var(--border-main)] text-center sm:grid-cols-3" data-delay="380">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-7 ${index !== 0 ? "border-t border-[var(--border-main)] sm:border-l sm:border-t-0" : ""}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display m-0 text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.05em] text-[var(--text-main)] tabular-nums">
                <StatValue value={stat.value} suffix={stat.suffix} text={stat.text} />
              </dd>
              <p className="mt-3 text-base text-[var(--text-muted)]" aria-hidden="true">{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
