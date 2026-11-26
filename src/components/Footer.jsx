import {
  FiMail,
  FiMapPin,
  FiPhone,
  FiGithub,
  FiLinkedin,
  FiArrowUpRight,
} from "react-icons/fi";
import useScrollReveal from "../hooks/useScrollReveal";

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

  const onWoodLink =
    "inline-flex items-center gap-1.5 text-sm font-medium text-[var(--on-wood)] underline decoration-[var(--on-wood-line)] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[var(--on-wood)]";

  const contacts = [
    { icon: FiMail, label: "Email", value: emailAddress, href: mailtoLink },
    { icon: FiPhone, label: "WhatsApp", value: "+62 877-8137-9800", href: whatsappLink, external: true },
    { icon: FiMapPin, label: "Location", value: "Jakarta, Indonesia" },
  ];

  return (
    <footer
      id="contact"
      className="wood relative mt-8 text-[var(--on-wood)]"
    >
      <div ref={revealRef} className="container relative z-10 mx-auto px-6 pt-20 md:px-12 lg:px-24">
        <div className="reveal grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end" data-delay="80">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.16em] text-[var(--on-wood-muted)]">
              Let&apos;s connect
            </p>

            <h2 className="max-w-3xl text-[clamp(2.75rem,6.6vw,5.75rem)] font-semibold leading-[0.98] tracking-[-0.055em] text-[var(--on-wood)] [text-wrap:balance]">
              Open to junior data and software engineering roles.{" "}
              <span className="text-[var(--on-wood-muted)]">Let&apos;s talk about your next project.</span>
            </h2>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-[var(--on-wood-muted)] md:text-xl">
              Have a role or a data problem in mind? I’d be happy to talk.
            </p>

            {/* Main Contact Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={mailtoLink}
                className="inline-flex items-center gap-2.5 rounded-full bg-[var(--on-wood)] px-6 py-3 text-sm font-semibold text-[#130a04] transition-opacity hover:opacity-90"
              >
                <FiMail className="text-base" aria-hidden="true" />
                Email Me
              </a>

              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={onWoodLink}>
                <FiPhone aria-hidden="true" />
                Chat on WhatsApp
                <FiArrowUpRight className="text-xs" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Contact details */}
          <dl className="border-t border-[var(--on-wood-line)]">
            {contacts.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <Icon className="shrink-0 text-[var(--on-wood-muted)]" aria-hidden="true" />
                  <dt className="w-24 shrink-0 font-mono text-xs text-[var(--on-wood-muted)]">{item.label}</dt>
                  <dd className="m-0 min-w-0 truncate text-sm font-medium text-[var(--on-wood)]">{item.value}</dd>
                </>
              );
              return (
                <div key={item.label} className="border-b border-[var(--on-wood-line)]">
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-4 py-4 transition-opacity hover:opacity-80"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-4">{content}</div>
                  )}
                </div>
              );
            })}

            {/* Social Links */}
            <div className="flex gap-6 pt-5">
              <a href="https://github.com/bimoghanis" target="_blank" rel="noopener noreferrer" className={onWoodLink}>
                <FiGithub aria-hidden="true" /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/bimo-ghanis-surya-putra-wibowo-967667217" target="_blank" rel="noopener noreferrer" className={onWoodLink}>
                <FiLinkedin aria-hidden="true" /> LinkedIn
              </a>
            </div>
          </dl>
        </div>

        {/* Bottom Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-[var(--on-wood-line)] py-6 text-center text-xs text-[var(--on-wood-muted)] md:flex-row md:text-left">
          <p>
            &copy; {new Date().getFullYear()} Bimo Ghanis Surya Putra Wibowo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
