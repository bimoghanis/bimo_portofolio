import Portrait from "../assets/bimo-portrait.webp";
import useScrollReveal from "../hooks/useScrollReveal";
import { FiArrowRight, FiClock, FiDatabase, FiAward } from "react-icons/fi";
import PropTypes from "prop-types";
import useCountUp from "../hooks/useCountUp";

const stats = [
  { value: 1, suffix: "+", label: "Years of experience", icon: FiClock },
  { value: 50, suffix: "M+", label: "Records migrated", icon: FiDatabase },
  { text: "S.Kom.", label: "Informatics graduate, Telkom University", icon: FiAward },
];

const headline = [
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
            className="mt-8 text-[clamp(2.75rem,6.4vw,5.75rem)] font-semibold leading-[0.96] tracking-[-0.022em] text-[var(--text-main)] [text-wrap:balance]"
            aria-label="Data & Software Engineer."
          >
            {headline.map((item, index) => (
              <span key={item.word} aria-hidden="true">
                <span
                  className={`word-rise ${item.accent ? `accent-gradient${item.word === "Engineer." ? " accent-gradient-2" : ""}` : ""}`}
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
            I turn messy data into systems people can trust. I&apos;ve migrated 50M+ university records with ETL and shipped a live website for a client.
          </p>

          <div className="reveal mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-4" data-delay="300">
            <a data-goatcounter-click="hero-get-in-touch"
              href="#contact"
              className="clay-button-primary inline-flex items-center gap-2 px-7 py-3.5 text-[15px] font-semibold"
            >
              Get in Touch
            </a>
            <a data-goatcounter-click="hero-view-my-work"
              href="#projects"
              className="link-grow group inline-flex items-center gap-2 text-[15px] font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--text-main)]"
            >
              View my work
              <FiArrowRight className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Stats */}
        <dl className="reveal mx-auto mt-12 grid max-w-5xl border-t border-[var(--border-main)] text-center sm:grid-cols-3" data-delay="380">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`py-7 ${index !== 0 ? "border-t border-[var(--border-main)] sm:border-l sm:border-t-0" : ""}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="font-display m-0 text-[clamp(2.25rem,4vw,3.25rem)] font-bold leading-none tracking-[-0.022em] text-[var(--text-main)] tabular-nums">
                <StatValue value={stat.value} suffix={stat.suffix} text={stat.text} />
              </dd>
              <p className="mt-3 inline-flex items-center gap-2 text-base text-[var(--text-muted)]" aria-hidden="true">{stat.icon && <stat.icon className="text-[var(--accent-main)]" />}{stat.label}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default Hero;
