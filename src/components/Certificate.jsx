import { useState } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import useScrollReveal from "../hooks/useScrollReveal";

import { visibleCertificates as sortedCertificates, issuerMark, formatCertificateDate } from "../data/certificates";

const Certificate = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const revealRef = useScrollReveal();

  const visibleCertificates = showAll
    ? sortedCertificates
    : sortedCertificates.slice(0, 6);

  return (
    <section
      id="certificates"
      className="relative py-12 text-[var(--text-main)] transition-colors duration-200 md:py-16"
    >
      <div ref={revealRef} className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="reveal mb-8 grid gap-3 lg:grid-cols-[200px_1fr] lg:gap-8">
          <p className="font-mono text-xs font-semibold uppercase leading-6 tracking-[0.12em] text-[var(--text-soft)]">
            <span className="text-[var(--accent-main)]">04</span> — Certificates
          </p>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-[clamp(2.25rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.022em] text-[var(--text-main)]">
                Licenses & Certifications
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
                Courses in data analysis, SQL, Python, and AI. Each one links to the original so you can verify it.
              </p>
            </div>
            <p className="shrink-0 font-mono text-xs text-[var(--text-muted)]">
              <span className="font-display mr-2 text-3xl font-bold tracking-[-0.022em] text-[var(--text-main)]">{sortedCertificates.length}</span>
              total certificates
            </p>
          </div>
        </div>

        {/* Certificate list */}
        <ul className="border-t border-[var(--border-main)]">
          {visibleCertificates.map((cert, index) => (
            <li
              key={`${cert.title}-${index}`}
              className="reveal group grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-5 gap-y-3 border-b border-[var(--border-main)] py-4 md:grid-cols-[96px_minmax(0,1fr)_180px_110px_auto]"
              data-delay={(index % 6) * 60}
            >
              <button
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-lg border border-[var(--border-main)] bg-[var(--bg-soft)] px-1.5 transition-colors duration-300 group-hover:border-[var(--accent-main)]"
                aria-label={`Preview ${cert.title}`}
              >
                <span className="text-center text-[11px] font-semibold leading-tight tracking-[-0.01em] text-[var(--text-soft)] transition-colors duration-300 group-hover:text-[var(--accent-main)] md:text-[13px]">
                  {issuerMark(cert.organizer)}
                </span>
              </button>

              <div className="min-w-0">
                <h3 className="text-[17px] font-medium leading-snug text-[var(--text-main)]">
                  <button type="button" onClick={() => setSelectedCert(cert)} className="text-left hover:underline hover:decoration-[var(--accent-main)] hover:decoration-2 hover:underline-offset-4">
                    {cert.title}
                  </button>
                </h3>
                <p className="mt-0.5 text-base text-[var(--text-muted)]">{cert.organizer}</p>
              </div>

              <p className="hidden font-mono text-xs text-[var(--accent-main)] md:block">{cert.category}</p>
              <p className="col-start-2 font-mono text-xs text-[var(--text-muted)] md:col-start-auto md:text-right">{formatCertificateDate(cert.date)}</p>

              <a data-goatcounter-click={`certificate-verify-${cert.title}`}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="col-start-2 inline-flex items-center gap-1 justify-self-start text-sm font-medium text-[var(--text-soft)] underline decoration-[var(--border-main)] decoration-2 underline-offset-[5px] transition-colors hover:text-[var(--text-main)] hover:decoration-[var(--accent-main)] md:col-start-auto md:justify-self-end"
              >
                Verify <FiArrowUpRight className="text-xs" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        {/* Show More Button */}
        <div className="reveal mt-8 flex justify-center" data-delay="150">
          <button
            type="button"
            onClick={() => setShowAll(!showAll)}
            className="clay-button bg-[var(--bg-main)] px-6 py-3 text-sm font-medium text-[var(--text-soft)]"
          >
            {showAll ? "Show fewer certificates" : `View all ${sortedCertificates.length} certificates`}
          </button>
        </div>
      </div>

      {/* Modal View Image */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[var(--bg-overlay)] p-4"
          style={{ backdropFilter: "blur(6px)" }}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="clay-card-static relative max-h-[90vh] w-full max-w-4xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-soft)] px-5 py-3.5">
              <div>
                <h3 className="text-sm font-bold text-[var(--text-main)]">
                  {selectedCert.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {selectedCert.organizer} • {formatCertificateDate(selectedCert.date)}
                </p>
              </div>

              <button
                type="button"
                className="clay-button flex h-9 w-9 shrink-0 items-center justify-center bg-[var(--bg-soft)] text-sm text-[var(--text-soft)]"
                onClick={() => setSelectedCert(null)}
                aria-label="Close preview"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>

            <div className="clay-inset mx-4 my-4 max-h-[62vh] overflow-auto bg-[var(--bg-soft)] p-3">
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="mx-auto w-full max-w-3xl rounded-xl object-contain"
              />
            </div>

            <div className="border-t border-[var(--border-soft)] px-5 py-3.5 text-right">
              <a data-goatcounter-click={`certificate-verify-${selectedCert.title}`}
                href={selectedCert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-button-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium"
              >
                Open Certificate <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificate;
