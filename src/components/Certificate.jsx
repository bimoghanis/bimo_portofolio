import { useState } from "react";
import { FiArrowUpRight, FiX } from "react-icons/fi";
import useScrollReveal from "../hooks/useScrollReveal";

import Dibimbingdata from "../assets/dibimbing.png";
import Dicodingpython from "../assets/dicodingpython.png";
import Dicodingsql from "../assets/dicodingsql.png";
import Dicodingdatascience from "../assets/dicodingdatascience.png";
import Dicodingdasarai from "../assets/dicodingdasarai.png";
import Hsk11Image from "../assets/hsk11.png";
import Hsk12Image from "../assets/hsk12.png";
import Hsk13Image from "../assets/hsk13.png";
import Hsk14Image from "../assets/hsk14.png";
import MyskillImage from "../assets/basicdata.png";

/* IBM SkillsBuild Certificate Assets */
import IbmClassifyingGraniteImage from "../assets/certificates/ibm_classifying_data_using_granite.png";
import IbmClassifyingGranitePdf from "../assets/certificates/ibm_classifying_data_using_granite.pdf";

import IbmEarnAcceptShareImage from "../assets/certificates/ibm_earn_accept_share.png";
import IbmEarnAcceptSharePdf from "../assets/certificates/ibm_earn_accept_share.pdf";

import IbmUnleashingAiAgentsImage from "../assets/certificates/ibm_unleashing_ai_agents.png";
import IbmUnleashingAiAgentsPdf from "../assets/certificates/ibm_unleashing_ai_agents.pdf";

import IbmIntelligentAiAgentImage from "../assets/certificates/ibm_intelligent_by_design_ai_agent.png";
import IbmIntelligentAiAgentPdf from "../assets/certificates/ibm_intelligent_by_design_ai_agent.pdf";

import IbmIntroLlmImage from "../assets/certificates/ibm_intro_large_language_models.png";
import IbmIntroLlmPdf from "../assets/certificates/ibm_intro_large_language_models.pdf";

import IbmAiLiteracyImage from "../assets/certificates/ibm_ai_literacy.png";
import IbmAiLiteracyPdf from "../assets/certificates/ibm_ai_literacy.pdf";

import IbmExploringAiImage from "../assets/certificates/ibm_exploring_ai.png";
import IbmExploringAiPdf from "../assets/certificates/ibm_exploring_ai.pdf";

import IbmInteractingAiImage from "../assets/certificates/ibm_interacting_with_ai.png";
import IbmInteractingAiPdf from "../assets/certificates/ibm_interacting_with_ai.pdf";

import IbmDataScienceLandscapeImage from "../assets/certificates/ibm_data_science_landscape.png";
import IbmDataScienceLandscapePdf from "../assets/certificates/ibm_data_science_landscape.pdf";

import IbmGettingStartedDataImage from "../assets/certificates/ibm_getting_started_with_data.png";
import IbmGettingStartedDataPdf from "../assets/certificates/ibm_getting_started_with_data.pdf";

import IbmIntroDataConceptsImage from "../assets/certificates/ibm_intro_data_concepts.png";
import IbmIntroDataConceptsPdf from "../assets/certificates/ibm_intro_data_concepts.pdf";

import IbmIntroTableauImage from "../assets/certificates/ibm_intro_tableau_desktop.png";
import IbmIntroTableauPdf from "../assets/certificates/ibm_intro_tableau_desktop.pdf";

import IbmGettingStartedAiImage from "../assets/certificates/ibm_getting_started_ai.png";
import IbmGettingStartedAiPdf from "../assets/certificates/ibm_getting_started_ai.pdf";

import IbmIntroAiImage from "../assets/certificates/ibm_intro_ai.png";
import IbmIntroAiPdf from "../assets/certificates/ibm_intro_ai.pdf";

import IbmLlmBasicsImage from "../assets/certificates/ibm_llm_basics.png";
import IbmLlmBasicsPdf from "../assets/certificates/ibm_llm_basics.pdf";

import IbmMasteringPromptingImage from "../assets/certificates/ibm_mastering_prompting.png";
import IbmMasteringPromptingPdf from "../assets/certificates/ibm_mastering_prompting.pdf";

/* Hacktiv8 Certificate Assets */
import Hacktiv8AiAgentDataImage from "../assets/certificates/hacktiv8_ai_agent_data_analysis.png";
import Hacktiv8AiAgentDataPdf from "../assets/certificates/hacktiv8_ai_agent_data_analysis.pdf";

/* Coursera IBM Certificate Assets */
import CourseraDataAnalysisPythonImage from "../assets/certificates/coursera_data_analysis_with_python.png";
import CourseraDataVizCognosImage from "../assets/certificates/coursera_data_visualization_dashboards_excel_cognos.png";
import CourseraDatabasesSqlPythonImage from "../assets/certificates/coursera_databases_sql_data_science_python.png";
import CourseraExcelBasicsImage from "../assets/certificates/coursera_excel_basics_data_analysis.png";
import CourseraIntroDataAnalyticsImage from "../assets/certificates/coursera_introduction_data_analytics.png";
import CourseraPythonDataScienceImage from "../assets/certificates/coursera_python_data_science_ai_development.png";
import CourseraPythonProjectImage from "../assets/certificates/coursera_python_project_data_science.png";

const courseraCertificates = [
  {
    title: "Data Analysis with Python",
    organizer: "IBM / Coursera",
    date: "25 Jun 2026",
    category: "Data Analysis",
    image: CourseraDataAnalysisPythonImage,
    link: "https://coursera.org/verify/T6CZQF5DYG4C",
  },
  {
    title: "Databases and SQL for Data Science with Python",
    organizer: "IBM / Coursera",
    date: "24 Jun 2026",
    category: "Database",
    image: CourseraDatabasesSqlPythonImage,
    link: "https://coursera.org/verify/VO5NQNYK64V3",
  },
  {
    title: "Python Project for Data Science",
    organizer: "IBM / Coursera",
    date: "24 Jun 2026",
    category: "Data Science",
    image: CourseraPythonProjectImage,
    link: "https://coursera.org/verify/RJLG5LGYXJ83",
  },
  {
    title: "Python for Data Science, AI & Development",
    organizer: "IBM / Coursera",
    date: "10 Jun 2026",
    category: "Python",
    image: CourseraPythonDataScienceImage,
    link: "https://coursera.org/verify/IHC1RU2DVUF1",
  },
  {
    title: "Data Visualization and Dashboards with Excel and Cognos",
    organizer: "IBM / Coursera",
    date: "10 Jun 2026",
    category: "Data Visualization",
    image: CourseraDataVizCognosImage,
    link: "https://coursera.org/verify/RSZFIQEWBPLE",
  },
  {
    title: "Excel Basics for Data Analysis",
    organizer: "IBM / Coursera",
    date: "08 Jun 2026",
    category: "Excel",
    image: CourseraExcelBasicsImage,
    link: "https://coursera.org/verify/ZRRUWV7WRC8R",
  },
  {
    title: "Introduction to Data Analytics",
    organizer: "IBM / Coursera",
    date: "08 Jun 2026",
    category: "Data Analytics",
    image: CourseraIntroDataAnalyticsImage,
    link: "https://coursera.org/verify/8OC5KQGT108U",
  },
];

const ibmCertificates = [
  {
    title: "Intelligent by Design: Build an AI Agent",
    organizer: "IBM SkillsBuild",
    date: "16 Jun 2026",
    category: "AI Agents",
    image: IbmIntelligentAiAgentImage,
    link: IbmIntelligentAiAgentPdf,
  },
  {
    title: "Introduction to Large Language Models",
    organizer: "IBM SkillsBuild",
    date: "15 Jun 2026",
    category: "LLM",
    image: IbmIntroLlmImage,
    link: IbmIntroLlmPdf,
  },
  {
    title: "Unleashing the Power of AI Agents",
    organizer: "IBM SkillsBuild",
    date: "03 Jun 2026",
    category: "AI Agents",
    image: IbmUnleashingAiAgentsImage,
    link: IbmUnleashingAiAgentsPdf,
  },
  {
    title: "Classifying Data Using IBM Granite",
    organizer: "IBM SkillsBuild",
    date: "02 Jun 2026",
    category: "AI / Data",
    image: IbmClassifyingGraniteImage,
    link: IbmClassifyingGranitePdf,
  },
  {
    title: "Large Language Model Basics",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "LLM",
    image: IbmLlmBasicsImage,
    link: IbmLlmBasicsPdf,
  },
  {
    title: "Mastering the Art of Prompting",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Prompt Engineering",
    image: IbmMasteringPromptingImage,
    link: IbmMasteringPromptingPdf,
  },
  {
    title: "AI Literacy",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Artificial Intelligence",
    image: IbmAiLiteracyImage,
    link: IbmAiLiteracyPdf,
  },
  {
    title: "Exploring Artificial Intelligence",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Artificial Intelligence",
    image: IbmExploringAiImage,
    link: IbmExploringAiPdf,
  },
  {
    title: "Interacting with AI",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Artificial Intelligence",
    image: IbmInteractingAiImage,
    link: IbmInteractingAiPdf,
  },
  {
    title: "Getting Started with Artificial Intelligence",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Artificial Intelligence",
    image: IbmGettingStartedAiImage,
    link: IbmGettingStartedAiPdf,
  },
  {
    title: "Introduction to Artificial Intelligence",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Artificial Intelligence",
    image: IbmIntroAiImage,
    link: IbmIntroAiPdf,
  },
  {
    title: "Data Science Landscape",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Data Science",
    image: IbmDataScienceLandscapeImage,
    link: IbmDataScienceLandscapePdf,
  },
  {
    title: "Getting Started with Data",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Data",
    image: IbmGettingStartedDataImage,
    link: IbmGettingStartedDataPdf,
  },
  {
    title: "Introduction to Data Concepts",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Data",
    image: IbmIntroDataConceptsImage,
    link: IbmIntroDataConceptsPdf,
  },
  {
    title: "Introduction to Tableau Desktop",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "Data Visualization",
    image: IbmIntroTableauImage,
    link: IbmIntroTableauPdf,
  },
  {
    title: "Earn it! Accept it! Share it! | IBM SkillsBuild",
    organizer: "IBM SkillsBuild",
    date: "01 Jun 2026",
    category: "IBM SkillsBuild",
    image: IbmEarnAcceptShareImage,
    link: IbmEarnAcceptSharePdf,
  },
];

const certificates = [
  {
    title: "Data: AI Agent for Data Analysis",
    organizer: "Hacktiv8 × IBM SkillsBuild",
    date: "28 Jul 2026",
    category: "Mini Bootcamp",
    image: Hacktiv8AiAgentDataImage,
    link: Hacktiv8AiAgentDataPdf,
  },

  ...courseraCertificates,

  {
    title: "Data Science & Data Analysis Specialization",
    organizer: "MySkill",
    date: "July 2025",
    category: "Data Analytics",
    image: MyskillImage,
    link: "https://drive.google.com/drive/folders/1M65gfTOgRRHrrj6FeNNlnJ2cNa9kesD2?usp=sharing",
  },
  {
    title: "Data Series Fair 17.0: Data Engineering",
    organizer: "Dibimbing",
    date: "February 2025",
    category: "Data Engineering",
    image: Dibimbingdata,
    link: "https://drive.google.com/file/d/1oWxOL_vAWmWACn9QrEzkttbtgeJkevot/view?usp=sharing",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    organizer: "Dicoding",
    date: "December 2024",
    category: "Programming",
    image: Dicodingpython,
    link: "https://drive.google.com/file/d/1wi6T4eQYjs_ytRkRAHszugdBpYe-bWQe/view?usp=sharing",
  },
  {
    title: "Belajar Dasar Structured Query Language SQL",
    organizer: "Dicoding",
    date: "December 2024",
    category: "Database",
    image: Dicodingsql,
    link: "https://drive.google.com/file/d/1FS_JZumkT2EOVoAvv7tJgmVSYQi9yaP9/view?usp=sharing",
  },
  {
    title: "Belajar Dasar Data Science",
    organizer: "Dicoding",
    date: "December 2024",
    category: "Data Science",
    image: Dicodingdatascience,
    link: "https://drive.google.com/file/d/1W5OOdoVEAKYZ4G8usTV5yoNl9Vw45e4U/view?usp=sharing",
  },
  {
    title: "Belajar Dasar AI",
    organizer: "Dicoding",
    date: "December 2024",
    category: "Artificial Intelligence",
    image: Dicodingdasarai,
    link: "https://drive.google.com/file/d/1RhIqry-cPFrDqchr5_GUBisjuhntm1HJ/view?usp=sharing",
  },

  ...ibmCertificates,

  {
    title: "Chinese Proficiency 1.4 HSK 2",
    organizer: "One Third Consulting & Abroad OTCA",
    date: "July 2025",
    category: "Language",
    image: Hsk14Image,
    link: "https://drive.google.com/file/d/16b_6gtUvXZYa0sGcVCbvhhOoL3UnDqRQ/view?usp=sharing",
  },
  {
    title: "Chinese Proficiency 1.3 HSK 1",
    organizer: "One Third Consulting & Abroad OTCA",
    date: "March 2025",
    category: "Language",
    image: Hsk13Image,
    link: "https://drive.google.com/file/d/14UOHKcxRq2TZgL7l_inlM0KH04m5tLcO/view?usp=sharing",
  },
  {
    title: "Chinese Proficiency 1.2 HSK 1",
    organizer: "One Third Consulting & Abroad OTCA",
    date: "March 2025",
    category: "Language",
    image: Hsk12Image,
    link: "https://drive.google.com/file/d/1Ytz3rKK94pLq-tYr2xTrNUY-uxqkdW1H/view?usp=sharing",
  },
  {
    title: "Chinese Proficiency 1.1 HSK 1",
    organizer: "One Third Consulting & Abroad OTCA",
    date: "January 2025",
    category: "Language",
    image: Hsk11Image,
    link: "https://drive.google.com/file/d/13aOwqAj8wZspkjTuhtswZUh0Uqck8l8A/view?usp=drive_link",
  },
];

/* Sort Helper */
const monthMap = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
  Jan: 0,
  Feb: 1,
  Mar: 2,
  Apr: 3,
  Jun: 5,
  Jul: 6,
  Aug: 7,
  Sep: 8,
  Oct: 9,
  Nov: 10,
  Dec: 11,
};

const getCertificateTime = (dateText) => {
  const cleanDate = dateText.trim();

  const fullDateMatch = cleanDate.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
  if (fullDateMatch) {
    const [, day, month, year] = fullDateMatch;
    return new Date(
      Number(year),
      monthMap[month] ?? 0,
      Number(day),
    ).getTime();
  }

  const monthYearMatch = cleanDate.match(/^([A-Za-z]+)\s+(\d{4})$/);
  if (monthYearMatch) {
    const [, month, year] = monthYearMatch;
    return new Date(Number(year), monthMap[month] ?? 0, 1).getTime();
  }

  return 0;
};

/* Introductory badges kept in the data but left off the page so the stronger certificates stand out. */
const hiddenCertificates = new Set([
  "Unleashing the Power of AI Agents",
  "Large Language Model Basics",
  "Mastering the Art of Prompting",
  "AI Literacy",
  "Exploring Artificial Intelligence",
  "Interacting with AI",
  "Getting Started with Artificial Intelligence",
  "Introduction to Artificial Intelligence",
  "Data Science Landscape",
  "Getting Started with Data",
  "Introduction to Data Concepts",
  "Earn it! Accept it! Share it! | IBM SkillsBuild",
]);

/* List thumbnails show the issuer's name in a uniform tile; the certificate image itself opens in the preview. */
const issuerMarks = {
  "IBM / Coursera": "Coursera",
  "IBM SkillsBuild": "IBM",
  "Hacktiv8 × IBM SkillsBuild": "Hacktiv8",
  "One Third Consulting & Abroad OTCA": "OTCA",
};
const issuerMark = (organizer) => issuerMarks[organizer] ?? organizer;

/* "25 Jun 2026" and "July 2025" both display as "Jun 2026" / "Jul 2025". */
const formatCertificateDate = (date) => {
  const parts = date.trim().split(/\s+/);
  const year = parts[parts.length - 1];
  const month = parts[parts.length - 2] ?? "";
  return month ? `${month.slice(0, 3)} ${year}` : year;
};

const Certificate = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const revealRef = useScrollReveal();

  const sortedCertificates = certificates.filter((cert) => !hiddenCertificates.has(cert.title)).sort(
    (a, b) => getCertificateTime(b.date) - getCertificateTime(a.date),
  );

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
