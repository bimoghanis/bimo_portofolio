import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
  FiArrowUp,
  FiDownload,
} from "react-icons/fi";
import useScrollReveal from "../hooks/useScrollReveal";
import bgLogo from "../assets/bg-logo.png";
import cvEnglish from "../assets/CV_Bimo Ghanis ENG August.pdf";
import cvIndonesian from "../assets/CV_Bimo Ghanis INDO August.pdf";

const logoMask = (url) => ({
  WebkitMaskImage: `url(${url})`,
  maskImage: `url(${url})`,
  WebkitMaskSize: "contain",
  maskSize: "contain",
  WebkitMaskRepeat: "no-repeat",
  maskRepeat: "no-repeat",
  WebkitMaskPosition: "center",
  maskPosition: "center",
});

const Footer = () => {
  const emailAddress = "bimoghanis@gmail.com";
  const whatsappNumber = "6287781379800";

  const emailSubject = "Opportunity / Collaboration Inquiry";
  const emailBody =
    "Hi Bimo, I would like to connect with you regarding an opportunity.";

  const mailtoLink = `mailto:${emailAddress}?subject=${encodeURIComponent(
    emailSubject,
  )}&body=${encodeURIComponent(emailBody)}`;

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi Bimo, I would like to connect with you regarding an opportunity.",
  )}`;

  const revealRef = useScrollReveal();

  const linkStyle =
    "group inline-flex items-center gap-2 text-[15px] text-[var(--on-wood)] opacity-85 transition-opacity hover:opacity-100";

  const columns = [
    {
      title: "Contact",
      links: [
        { icon: FiMail, label: emailAddress, href: mailtoLink },
        { icon: FiPhone, label: "WhatsApp", href: whatsappLink, external: true },
        { icon: FiMapPin, label: "Jakarta, Indonesia" },
      ],
    },
    {
      title: "Profiles",
      links: [
        { icon: FiGithub, label: "GitHub", href: "https://github.com/bimoghanis", external: true },
        { icon: FiLinkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/bimo-ghanis-surya-putra-wibowo-967667217", external: true },
        { icon: FiDownload, label: "CV (English)", href: cvEnglish, download: "CV-Bimo-Ghanis-EN.pdf" },
        { icon: FiDownload, label: "CV (Indonesia)", href: cvIndonesian, download: "CV-Bimo-Ghanis-ID.pdf" },
      ],
    },
    {
      title: "Currently",
      links: [
        { label: "Speech AI Evaluation, RWS" },
        { label: "Web Developer, ARGHA Co." },
        { label: "Data Scientist Bootcamp, Digital Skola" },
        { label: "Open to full-time roles" },
      ],
    },
  ];

  return (
    <footer
      id="contact"
      className="wood relative mt-8 overflow-hidden text-[var(--on-wood)]"
    >
      {/* Large faint logo watermark so the wood doesn't feel empty */}
      <span
        className="pointer-events-none absolute -right-16 -top-10 h-[420px] w-[560px] rotate-[-8deg] bg-white opacity-[0.045] md:-right-10 md:h-[520px] md:w-[700px]"
        style={logoMask(bgLogo)}
        aria-hidden="true"
      />

      <div ref={revealRef} className="container relative z-10 mx-auto px-6 pt-16 md:px-12 lg:px-24">
        <div className="reveal" data-delay="80">
          <h2 className="max-w-3xl text-[clamp(2.5rem,5.4vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-[var(--on-wood)] [text-wrap:balance]">
            Let&apos;s work together.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[var(--on-wood-muted)]">
            Open to data analyst, data engineer, BI, and software roles. If you have a role or a data problem in mind, email me.
          </p>

          <a data-goatcounter-click="footer-email-me"
            href={mailtoLink}
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[var(--on-wood)] px-6 py-3 text-[15px] font-semibold text-[#130a04] transition-opacity hover:opacity-90"
          >
            <FiMail className="text-base" aria-hidden="true" />
            Email Me
          </a>
        </div>

        {/* Info columns */}
        <div className="reveal mt-16 grid gap-10 border-t border-[var(--on-wood-line)] pt-10 sm:grid-cols-3" data-delay="140">
          {columns.map((column) => (
            <div key={column.title}>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--on-wood-muted)]">{column.title}</p>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => {
                  const Icon = link.icon;
                  const inner = (
                    <>
                      {Icon && <Icon className="shrink-0 text-[var(--on-wood-muted)]" aria-hidden="true" />}
                      <span className="truncate">{link.label}</span>
                      {link.external && <FiArrowUpRight className="shrink-0 text-xs opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />}
                    </>
                  );
                  return (
                    <li key={link.label} className="min-w-0">
                      {link.href ? (
                        <a data-goatcounter-click={link.download ? `cv-download-${link.download}` : link.external ? `footer-${link.label.toLowerCase()}` : undefined}
                          href={link.href}
                          className={linkStyle}
                          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          {...(link.download ? { download: link.download } : {})}
                        >
                          {inner}
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-[15px] text-[var(--on-wood)] opacity-85">{inner}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--on-wood-line)] py-6 text-sm text-[var(--on-wood-muted)] sm:flex-row">
          <p className="inline-flex items-center gap-3">
            <span className="block h-5 w-7 bg-[var(--on-wood-muted)]" style={logoMask(bgLogo)} aria-hidden="true" />
            &copy; {new Date().getFullYear()} Bimo Ghanis Surya Putra Wibowo
          </p>
          <a href="#home" className="inline-flex items-center gap-2 transition-colors hover:text-[var(--on-wood)]">
            Back to top <FiArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
