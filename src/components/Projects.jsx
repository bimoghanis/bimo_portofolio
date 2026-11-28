import { useRef, useState } from "react";
import PropTypes from "prop-types";
import useScrollReveal from "../hooks/useScrollReveal";
import { FiArrowUpRight, FiArrowRight, FiX, FiDatabase, FiCpu, FiGlobe, FiSmartphone, FiFileText } from "react-icons/fi";

import Logotunc from "../assets/covers/tunc-migration.jpg";
import Webpemilihankel from "../assets/covers/group-selection.jpg";
import Leg5appandro from "../assets/covers/leg5.jpg";
import ClinicImage from "../assets/covers/aldiora.jpg";
import ArvaCover from "../assets/covers/arva.jpg";
import serviceopertation from "../assets/covers/service-operations.jpg";
import HousePriceThumb from "../assets/covers/house-price.jpg";
import sentimentAnalysisThumb from "../assets/covers/nlp-sentiment.jpg";
import CampaignThumb from "../assets/covers/campaign-analysis.jpg";
import DashboardThumb from "../assets/covers/sales-dashboard.jpg";
import SqlThumb from "../assets/covers/ecommerce-sql.jpg";
import RestaurantDbThumb from "../assets/covers/restaurant-db.jpg";
import SellerGmvThumb from "../assets/covers/seller-gmv.jpg";
import PythonThumb from "../assets/covers/python-functions.jpg";
import ChurnThumb from "../assets/covers/churn-visualization.jpg";
import UsedCarThumb from "../assets/covers/used-car-analysis.jpg";

/* Covers in assets/covers share one layout: the headline result on the left, the real chart, schema or screenshot on the right. */
/* Homework files live in public/docs/bootcamp. PDFs open from the site; code and notebooks open on GitHub, which renders them. */
const DOCS = `${import.meta.env.BASE_URL}docs/bootcamp/`;
const GH_DOCS = "https://github.com/bimoghanis/bimo_portofolio/blob/main/public/docs/bootcamp/";

const projects = [
  {
    title: "Service Operations Data Analysis",
    featured: 2,
    category: "Data",
    date: "Oct 2025",
    description: "Cleaned 2,666 service records down to 1,986 usable rows and found satisfaction 15% lower in night sessions, with the sharpest drop in AI-handled sessions.",
    image: serviceopertation,
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    demo: "https://drive.google.com/drive/folders/1IK5_sZJ-BDbkCw4QGl1sIJMVCeU668jI?usp=sharing",
    actionLabel: "View Report",
    caseStudy: {
      problem: "The service-operation dataset contained missing AI response and accuracy fields, making it difficult to compare satisfaction across sessions.",
      role: "I profiled and cleaned the dataset, then explored satisfaction patterns by session timing and AI interaction.",
      process: "Reviewed 2,666 rows, isolated 1,986 usable records after cleaning, and compared response and satisfaction trends with Python, Pandas, Matplotlib, and Seaborn.",
      result: "Night-session satisfaction was 15% lower, and the drop was clearest in AI sessions, so night staffing and AI response quality are the first things to check.",
      insightViews: {
        quality: [
          { label: "Usable rows", value: "1,986", percent: 74.5 },
          { label: "Rows needing cleaning", value: "680", percent: 25.5 },
        ],
        satisfaction: [
          { label: "Day session baseline", value: "100 index", percent: 100 },
          { label: "Night session", value: "85 index", percent: 85 },
        ],
      },
    },
  },
  {
    title: "NLP Sentiment Analysis",
    category: "Machine Learning",
    date: "Dec 2025",
    description: "Fine-tuned a DistilBERT model to read the sentiment of Amazon reviews, with a reproducible pipeline from preprocessing to error analysis.",
    image: sentimentAnalysisThumb,
    tech: ["Python", "PyTorch", "Hugging Face", "DistilBERT"],
    demo: "https://drive.google.com/drive/folders/1Mh2_dArpN_00IomhnAjxPRTPjJxbVvJ9?usp=sharing",
    actionLabel: "Case Study",
    caseStudy: {
      problem: "Classify the sentiment of Amazon reviews while keeping the workflow reproducible and inspectable.",
      role: "I prepared the text data, fine-tuned a DistilBERT model, and documented evaluation and error analysis.",
      process: "Built the preprocessing and training workflow with Hugging Face and PyTorch, then reviewed misclassified examples to understand model limitations.",
      result: "A fine-tuned DistilBERT classifier with every step documented, from data preparation to evaluation and a review of the reviews it got wrong.",
    },
  },
  {
    title: "House Price Prediction",
    category: "Machine Learning",
    date: "Dec 2025",
    description: "Predicted house prices with a regression model and used a Genetic Algorithm to test whether fewer features still hold up.",
    image: HousePriceThumb,
    tech: ["Python", "Scikit-learn", "Genetic Algorithm", "Colab"],
    demo: "https://colab.research.google.com/drive/1pBTbqCIYa_5IEkxqSsqtML9iGEYg6lMZ?usp=sharing",
    actionLabel: "Open Notebook",
    caseStudy: {
      problem: "Estimate house prices while testing whether a smaller feature set can keep the regression workflow useful.",
      role: "I trained the regression model and compared feature subsets selected with a Genetic Algorithm.",
      process: "Built a reproducible Google Colab workflow with Python and Scikit-learn, then evaluated feature-selection alternatives.",
      result: "The notebook compares the full-feature regression model with models trained on the feature subsets the Genetic Algorithm picked.",
    },
  },
  {
    title: "ARVA.id Corporate Website",
    category: "Web",
    date: "Oct – Nov 2026",
    description: "Built the official website for ARVA Investment Holdings at Sofyan Corp: a multi-page React and TypeScript site presenting its capabilities, portfolio, contributions, and recognitions, now live at arva.id.",
    image: ArvaCover,
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    demo: "https://arva.id",
    actionLabel: "Visit Site",
    caseStudy: {
      problem: "ARVA Investment Holdings needed an official site to present its three strategic initiatives, capabilities, network, and recognitions to partners and institutions.",
      role: "I developed the website as part of the Sofyan Corp IT team and wrote the handover documentation for the next developer.",
      process: "React 19 with TypeScript, Vite, and Tailwind CSS v4, with React Router pages for Capabilities, Background and the 2026–2045 roadmap, Network, Contribution, Acknowledgement, and Contact. Scroll animations use a lightweight IntersectionObserver that respects reduced-motion settings, and a preview mode let management review draft pages while visitors saw an under-construction notice.",
      result: "The site is live at arva.id, with a README and handover guide covering how to run, build, and update it.",
    },
  },
  {
    title: "Aldiora Clinic Website",
    featured: 4,
    category: "Web",
    date: "Dec 2025 – Apr 2026",
    description: "Designed and shipped a live, mobile-first clinic website with WhatsApp booking, built on reusable React and Tailwind components.",
    image: ClinicImage,
    tech: ["React", "Vite", "Tailwind CSS"],
    demo: "https://bimoghanis.github.io/proyekwebbeautyclinic/#/",
    actionLabel: "Live Demo",
  },
  {
    title: "Group Selection System",
    category: "Web",
    date: "Dec 2024",
    description: "Automated fair group selection with combination and permutation logic in a Next.js web app.",
    image: Webpemilihankel,
    tech: ["Next.js", "Algorithm", "Web App"],
    github: "https://github.com/bimoghanis/tubes_aka.git",
    demo: "#",
    actionLabel: "Live Demo",
  },
  {
    title: "Telkom University National Campus",
    featured: 1,
    category: "Data",
    date: "Jul 2023 – Sep 2024",
    description: "Mapped branch-campus database structures and documented the ETL flows behind a 50M+ record migration, using DBeaver and Pentaho PDI.",
    image: Logotunc,
    tech: ["DBeaver", "Pentaho PDI", "ETL", "Database"],
    demo: "#",
    actionLabel: "Case Study",
  },
  {
    title: "Leg5 Mobile App",
    category: "Mobile",
    date: "Jan – Mar 2023",
    description: "Built an Android forum that connects street-food fans with local vendors, using Kotlin and Firebase.",
    image: Leg5appandro,
    tech: ["Kotlin", "Firebase", "Android"],
    github: "https://github.com/bimoghanis/leg5appmobile.git",
    demo: "#",
    actionLabel: "View Project",
  },

  /* ── Digital Skola Data Scientist Bootcamp (Batch 66) ── */
  {
    title: "Credit Card Campaign Analysis",
    featured: 3,
    category: "Data",
    bootcamp: true,
    date: "2026",
    description: "Tested whether a credit-card campaign lifted usage for 200 customers: no real change after one month (p = 0.19), a clear lift after two months (+5.8 on average, p < 0.001), with women responding faster than men.",
    image: CampaignThumb,
    tech: ["Python", "SciPy", "Pandas", "Seaborn"],
    caseStudy: {
      problem: "A bank ran a campaign to raise credit-card usage and needed to know whether it worked, and for whom.",
      role: "I explored the data, checked test assumptions, and ran the hypothesis tests.",
      process: "Paired t-tests on usage before vs. one and two months after the campaign, a Wilcoxon test as a robustness check, and Welch's t-test to compare men and women, with Shapiro–Wilk and Levene checks first.",
      result: "No significant lift after one month (p = 0.19), a significant medium-size lift after two months (+5.8, Cohen's d 0.63). Women's usage rose from the first month, men's only in the second.",
    },
    docs: [
      { label: "Open in Colab", href: "https://colab.research.google.com/drive/17M2S9bc0zRNwHc_R8aOlZ9y6uHIK7z0t?usp=sharing" },
      { label: "Notebook on GitHub", href: `${GH_DOCS}hw5-credit-card-campaign-analysis.ipynb` },
    ],
  },
  {
    title: "Credit Card Churn Visualization",
    category: "Data",
    bootcamp: true,
    date: "2026",
    description: "Visualized 10,127 credit-card customers to see who churns: 16.1% left, and churned customers stand out by low activity (about 45 transactions and $3,095 a year) rather than by income.",
    image: ChurnThumb,
    tech: ["Python", "Seaborn", "Matplotlib", "Pandas"],
    caseStudy: {
      problem: "A bank wanted to understand its credit-card customers and spot early signs of churn.",
      role: "I explored the BankChurners dataset and built every chart with written insights.",
      process: "Pie and donut charts for churn and gender, bar charts for education and income, an age histogram, a churn-by-income countplot, a transaction scatterplot, and a correlation heatmap.",
      result: "Churn is 16.1%. Income barely separates churners (13.5% to 17.3% across groups), but transaction behavior does: churned customers cluster at low counts and amounts, and transaction count and amount correlate strongly (r ≈ 0.81).",
    },
    docs: [
      { label: "Open in Colab", href: "https://colab.research.google.com/drive/1dlWmzohCmSdhA71-iMV3SAUUzOANKOPm?usp=sharing" },
      { label: "Notebook on GitHub", href: `${GH_DOCS}hw6-churn-data-visualization.ipynb` },
    ],
  },
  {
    title: "E-commerce Sales Dashboard",
    category: "Data",
    bootcamp: true,
    date: "2026",
    description: "Built a one-page Looker Studio dashboard for 2017 e-commerce sales: $733K across 1,687 transactions and 693 customers, with a daily trend, top 10 products, and sales by segment, category, and US state.",
    image: DashboardThumb,
    tech: ["Looker Studio", "Excel", "Data Cleaning"],
    caseStudy: {
      problem: "Give stakeholders a one-page view of e-commerce sales performance for 2017 (Alchemist mini project).",
      role: "I cleaned the order data and built the dashboard in Looker Studio.",
      process: "Cleaned 9,994 order rows (dates, formats, consistency), then built scorecards for total sales, transactions and unique customers, a daily sales trend, a top 10 products table, and breakdowns by segment, category and US state.",
      result: "2017 sales reached $733,215 from 1,687 transactions and 693 unique customers. Technology led categories ($271.7K), Consumer was the largest segment (45.3%), and California and New York stood out on the map.",
    },
    docs: [
      { label: "Open dashboard", href: "https://datastudio.google.com/reporting/3ec62b4f-4f38-460c-b616-059424e18f21" },
      { label: "Dashboard (PDF)", href: "https://drive.google.com/file/d/1Hql6oQ0kKc3TqB-hxE4B2HB5ZiohSj2N/view" },
    ],
  },
  {
    title: "Used Car Price Analysis",
    category: "Data",
    bootcamp: true,
    date: "2026",
    description: "Cleaned 1,310 used-car listings (missing values, 10 duplicates, coded columns), grouped 15 brands into market segments, and adjusted prices for inflation: premium cars cost about 3x more, and mileage pulls price down (r = -0.50).",
    image: UsedCarThumb,
    tech: ["Python", "Pandas", "Seaborn", "Data Wrangling"],
    caseStudy: {
      problem: "Turn a messy used-car listing dataset into something reliable enough to answer pricing questions (Wrangler mini project).",
      role: "I did the full wrangling and analysis in Python.",
      process: "Checked missing values in year, transmission and mileage, removed 10 duplicate rows, decoded fuel and transmission codes with replace() and map(), grouped brands into Mass Market, Value and Premium segments, and built an inflation-adjusted price in 2023 rupiah.",
      result: "Median adjusted price is Rp256.7M for Premium vs. about Rp77M for Mass Market and Value brands. Mileage correlates negatively with price (Pearson -0.50, Spearman -0.64), and average price by fuel type is misleading because brand mix differs per fuel.",
    },
    docs: [
      { label: "Notebook on GitHub", href: `${GH_DOCS}mini-wrangler-used-car-analysis.ipynb` },
      { label: "Report (PDF)", href: "https://drive.google.com/file/d/1XwCkU7cexHh50EMlR8trrJxBZrgKMQz4/view" },
    ],
  },
  {
    title: "E-commerce SQL Analysis",
    category: "Data",
    bootcamp: true,
    date: "2026",
    description: "Answered five business questions on an online-sales database in PostgreSQL, from monthly product lists and top categories to average GMV and above-average customer tenure.",
    image: SqlThumb,
    tech: ["PostgreSQL", "SQL", "DBeaver"],
    caseStudy: {
      problem: "Answer five business questions from an online-sales and customers database.",
      role: "I wrote and ran every query in PostgreSQL using DBeaver.",
      process: "Filtered by date parts, grouped with HAVING, computed GMV as quantity × average price, compared customers against a subquery average, and joined sales to customers by city.",
      result: "Office led all categories with 88,383 units, ahead of Apparel (32,438) and Drinkware (30,501), and the average GMV for Bags came to about 80.40.",
    },
    docs: [{ label: "Full report (PDF)", href: `${DOCS}hw1-sql-ecommerce.pdf` }],
  },
  {
    title: "Restaurant Reviews Database",
    category: "Data",
    bootcamp: true,
    date: "2026",
    description: "Designed a restaurant-review schema with a cascading foreign key and ran full CRUD plus ranking queries (top-rated restaurant, review counts, latest review) for a Flask app in GitHub Codespaces.",
    image: RestaurantDbThumb,
    tech: ["PostgreSQL", "Flask", "Codespaces"],
    caseStudy: {
      problem: "Manage relational data end to end for a restaurant-review app.",
      role: "I designed the schema and wrote all the SQL.",
      process: "Two tables linked by a foreign key with ON DELETE CASCADE, sample data, create/read/update/delete queries and joins, plus an extra menu table with its own foreign key.",
      result: "Ranking queries for the top-rated restaurant, review counts, and each restaurant's latest review, running behind a Flask app in GitHub Codespaces.",
    },
    docs: [
      { label: "Full report (PDF)", href: `${DOCS}hw2-restaurant-reviews-sql.pdf` },
      { label: "SQL script", href: `${GH_DOCS}hw2-restaurant-reviews.sql` },
    ],
  },
  {
    title: "Seller GMV Analysis",
    category: "Data",
    bootcamp: true,
    date: "2026",
    description: "Merged transaction and seller data in Pandas to compute GMV, pivot it by category group and month, and find the top sellers for August and September 2017.",
    image: SellerGmvThumb,
    tech: ["Pandas", "NumPy", "Matplotlib"],
    caseStudy: {
      problem: "Find which sellers drive the most value in an e-commerce dataset.",
      role: "I cleaned, combined and summarized the data in Pandas.",
      process: "Built a title-case full-name column, computed GMV as amount minus seller discount plus delivery fee, mapped categories into two groups, pivoted GMV by month, and merged transactions with seller data.",
      result: "Found the top seller by GMV for August 2017 and the seller with the most Fashion transactions in September 2017.",
    },
    docs: [
      { label: "Open in Colab", href: "https://colab.research.google.com/drive/1YButh7-9yBjVYwH_UEp0GYX1L-P12eHY?usp=sharing" },
      { label: "Notebook on GitHub", href: `${GH_DOCS}hw4-seller-gmv-analysis.ipynb` },
    ],
  },
  {
    title: "Python Functions from Scratch",
    category: "Data",
    bootcamp: true,
    date: "Oct 2026",
    description: "Wrote five Python functions without built-in shortcuts like max() or sum(): largest of three numbers, list average, even/odd counts, letter ordering, and character frequency.",
    image: PythonThumb,
    tech: ["Python"],
    caseStudy: {
      problem: "Practise core programming logic without leaning on built-in helpers.",
      role: "I wrote and tested each function.",
      process: "Loops and conditionals only, with no max(), min(), sum() or mean(), and test cases for every function.",
      result: "Five working functions: largest of three numbers, list average, even/odd counts, lowercase-then-uppercase ordering, and character frequency.",
    },
    docs: [
      { label: "Open in Colab", href: "https://colab.research.google.com/drive/109Lk_DR-HXJoDUPxJxnrIsfWJDWLKkfl?usp=sharing" },
      { label: "Code on GitHub", href: `${GH_DOCS}hw3-python-functions.py` },
    ],
  },
];

const categoryIcons = {
  Data: FiDatabase,
  "Machine Learning": FiCpu,
  Web: FiGlobe,
  Mobile: FiSmartphone,
};

const CategoryLabel = ({ category }) => {
  const Icon = categoryIcons[category];
  return (
    <span className="inline-flex items-center gap-1.5">
      {Icon && <Icon aria-hidden="true" />}
      {category}
    </span>
  );
};

CategoryLabel.propTypes = { category: PropTypes.string.isRequired };

const filters = ["All", "Web", "Data", "Machine Learning", "Mobile", "Bootcamp"];

/* Accent taken from a project screenshot: the most saturated pixel of a 24x24 thumbnail,
   darkened for light mode or lightened for dark mode so text stays readable. */
const colorCache = new Map();
const readDominantColor = (src) =>
  new Promise((resolve) => {
    if (colorCache.has(src)) return resolve(colorCache.get(src));
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 24;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, 24, 24);
        const data = ctx.getImageData(0, 0, 24, 24).data;
        let best = null;
        let bestScore = -1;
        for (let i = 0; i < data.length; i += 4) {
          const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max ? (max - min) / max : 0;
          const val = max / 255;
          const score = sat * 1.4 + val * 0.3;
          if (score > bestScore) {
            bestScore = score;
            best = [r, g, b];
          }
        }
        const result = bestScore >= 0.35 ? best : null;
        colorCache.set(src, result);
        resolve(result);
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });

const toReadableAccent = ([r, g, b], dark) => {
  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const adjust = (v) => {
    if (dark) return Math.round(lum < 0.55 ? v + (255 - v) * 0.35 : v);
    return Math.round(lum > 0.4 ? v * 0.55 : v);
  };
  return `rgb(${adjust(r)}, ${adjust(g)}, ${adjust(b)})`;
};

const linkStyle =
  "link-grow inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-soft)] transition-colors hover:text-[var(--text-main)]";

const ProjectActions = ({ project, onCaseStudy }) => {
  const hasDemo = project.demo && project.demo !== "#";
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      {project.caseStudy && (
        <button type="button" onClick={onCaseStudy} className="clay-button-primary px-4 py-2 text-sm font-medium">
          Case Study
        </button>
      )}
      {hasDemo && (
        <a data-goatcounter-click={`project-demo-${project.title}`} href={project.demo} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          {project.caseStudy && project.actionLabel === "Case Study" ? "Source materials" : project.actionLabel} <FiArrowUpRight className="text-xs" aria-hidden="true" />
        </a>
      )}
      {project.github && (
        <a data-goatcounter-click={`project-github-${project.title}`} href={project.github} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          GitHub <FiArrowUpRight className="text-xs" aria-hidden="true" />
        </a>
      )}
      {project.docs?.map((doc) => (
        <a data-goatcounter-click={`project-doc-${project.title}-${doc.label}`} key={doc.href} href={doc.href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          <FiFileText aria-hidden="true" />
          {doc.label}
          <FiArrowUpRight className="text-xs" aria-hidden="true" />
        </a>
      ))}
      {!project.github && !hasDemo && !project.caseStudy && !project.docs && (
        <span className="font-mono text-xs text-[var(--text-muted)]">Private project</span>
      )}
    </div>
  );
};

ProjectActions.propTypes = {
  project: PropTypes.object.isRequired,
  onCaseStudy: PropTypes.func.isRequired,
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);
  const [activeInsight, setActiveInsight] = useState("quality");
  const [showAll, setShowAll] = useState(false);
  const revealRef = useScrollReveal();
  const sectionRef = useRef(null);
  const hoverToken = useRef(0);

  /* "All" opens on the featured projects; the rest sit behind "Show all". Other filters list everything they match. */
  const matchingProjects =
    activeFilter === "All"
      ? [...projects].sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99))
      : activeFilter === "Bootcamp"
        ? projects.filter((project) => project.bootcamp)
        : projects.filter((project) => project.category === activeFilter);
  const isCollapsed = activeFilter === "All" && !showAll;
  const filteredProjects = isCollapsed ? matchingProjects.filter((project) => project.featured) : matchingProjects;
  const hiddenCount = matchingProjects.length - filteredProjects.length;
  const activeProject = filteredProjects[Math.min(activeIndex, filteredProjects.length - 1)];

  const openCaseStudy = (project) => {
    setActiveCaseStudy(project);
    setActiveInsight("quality");
  };

  const clearAccent = () => {
    hoverToken.current += 1;
    const el = sectionRef.current;
    if (!el) return;
    el.style.removeProperty("--accent-main");
  };

  const showProject = async (index) => {
    setActiveIndex(index);
    const project = filteredProjects[index];
    if (!project?.image) return;
    const token = ++hoverToken.current;
    const rgb = await readDominantColor(project.image);
    const el = sectionRef.current;
    if (!el || token !== hoverToken.current) return;
    if (!rgb) {
      clearAccent();
      return;
    }
    const dark = document.documentElement.classList.contains("dark");
    el.style.setProperty("--accent-main", toReadableAccent(rgb, dark));
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-12 text-[var(--text-main)] transition-colors duration-200 md:py-16"
    >
      <div ref={revealRef} className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24">
        {/* Header */}
        <div className="reveal mb-8 grid gap-3 lg:grid-cols-[200px_1fr] lg:gap-8">
          <p className="font-mono text-xs font-semibold uppercase leading-6 tracking-[0.12em] text-[var(--text-soft)]">
            <span className="text-[var(--accent-main)]">02</span> — Projects
          </p>

          <div className="flex flex-col gap-7">
            <div>
              <h2 className="text-[clamp(2.25rem,4.6vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.022em] text-[var(--text-main)]">
                Featured Projects
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--text-muted)]">
                Data analysis, machine learning, web, and mobile work. Most entries link to a notebook, report, or live site.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-x-5 gap-y-2" role="group" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={activeFilter === filter}
                  onClick={() => {
                    setActiveFilter(filter);
                    setActiveIndex(0);
                    setShowAll(false);
                    clearAccent();
                  }}
                  className={`text-base transition-colors duration-200 ${
                    activeFilter === filter
                      ? "font-medium text-[var(--text-main)] underline decoration-[var(--accent-main)] decoration-2 underline-offset-[6px]"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* List + preview */}
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-14">
          <ol className="border-t border-[var(--border-main)]" onMouseLeave={clearAccent}>
            {filteredProjects.map((project, index) => {
              const isActive = activeProject === project;
              return (
                <li
                  key={`${project.title}-${activeFilter}`}
                  className="reveal border-b border-[var(--border-main)]"
                  data-delay={(index % 6) * 60}
                >
                  <button
                    type="button"
                    onMouseEnter={() => showProject(index)}
                    onFocus={() => showProject(index)}
                    onClick={() => showProject(index)}
                    aria-current={isActive ? "true" : undefined}
                    className="group grid w-full grid-cols-[40px_minmax(0,1fr)_auto] items-baseline gap-3 py-6 text-left"
                  >
                    <span className="font-mono text-xs text-[var(--text-muted)]">{String(index + 1).padStart(2, "0")}</span>
                    <span className="min-w-0">
                      <span
                        className={`block font-display text-[clamp(1.5rem,2.8vw,2.2rem)] font-semibold leading-[1.1] tracking-[-0.022em] transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:translate-x-1.5 ${
                          isActive ? "text-[var(--text-main)]" : "text-[var(--text-muted)]"
                        }`}
                      >
                        {project.title}
                      </span>
                      <span className="mt-2 hidden flex-wrap items-center gap-x-3 font-mono text-xs text-[var(--text-muted)] lg:flex">
                        <span className="text-[var(--accent-main)]"><CategoryLabel category={project.category} /></span>
                        <span>{project.bootcamp ? `Data Scientist Bootcamp · ${project.date}` : project.date}</span>
                      </span>
                    </span>
                    <FiArrowRight
                      className={`hidden self-center text-xl text-[var(--accent-main)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:block ${
                        isActive ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Mobile: details inline */}
                  <div className="grid gap-4 pb-6 pl-[48px] lg:hidden">
                    {project.image && (
                      <img src={project.image} alt={`${project.title} cover`} loading="lazy" className="aspect-[16/10] w-full rounded-xl border border-[var(--border-main)] object-cover" />
                    )}
                    <p className="flex items-center gap-2 font-mono text-xs text-[var(--accent-main)]"><CategoryLabel category={project.category} /> · {project.bootcamp ? `Data Scientist Bootcamp, Digital Skola · ${project.date}` : project.date}</p>
                    <p className="text-base leading-relaxed text-[var(--text-muted)]">{project.description}</p>
                    <ProjectActions project={project} onCaseStudy={() => openCaseStudy(project)} />
                  </div>
                </li>
              );
            })}
            {(hiddenCount > 0 || (activeFilter === "All" && showAll)) && (
              <li className="pt-8">
                <button
                  type="button"
                  onClick={() => {
                    if (showAll) sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    setShowAll(!showAll);
                    setActiveIndex(0);
                    clearAccent();
                  }}
                  aria-expanded={showAll}
                  className="clay-button bg-[var(--bg-main)] px-6 py-3 text-sm font-medium text-[var(--text-soft)]"
                >
                  {showAll ? "Show featured only" : `Show all ${matchingProjects.length} projects`}
                </button>
              </li>
            )}
          </ol>

          {/* Desktop: sticky preview of the hovered project */}
          {activeProject && (
            <aside key={activeProject.title} className="fade-swap sticky top-28 hidden lg:block" aria-live="polite">
              {activeProject.image ? (
                <img
                  src={activeProject.image}
                  alt={`${activeProject.title} cover`}
                  className="aspect-[16/10] w-full rounded-2xl border border-[var(--border-main)] bg-[var(--bg-soft)] object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.015]"
                />
              ) : (
                <div className="grid aspect-[16/10] w-full place-items-center rounded-2xl border border-[var(--border-main)] bg-[var(--bg-soft)] text-xs text-[var(--text-muted)]">
                  No image provided
                </div>
              )}
              <p className="mt-5 flex gap-4 font-mono text-xs text-[var(--text-muted)]">
                <span className="text-[var(--accent-main)]"><CategoryLabel category={activeProject.category} /></span>
                <span>{activeProject.date}</span>
                {activeProject.bootcamp && <span>Data Scientist Bootcamp, Digital Skola</span>}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">{activeProject.description}</p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-[var(--text-soft)]">
                {activeProject.tech.join("  /  ")}
              </p>
              <div className="mt-6">
                <ProjectActions project={activeProject} onCaseStudy={() => openCaseStudy(activeProject)} />
              </div>
            </aside>
          )}
        </div>

        {activeCaseStudy && (
          <div
            className="fixed inset-0 z-[70] grid place-items-center bg-[var(--bg-overlay)] px-5 py-8 backdrop-blur-sm"
            role="presentation"
            onClick={(event) => {
              if (event.target === event.currentTarget) setActiveCaseStudy(null);
            }}
          >
            <article
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-main)] bg-[var(--bg-main)] p-6 text-[var(--text-main)] shadow-2xl md:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="case-study-title"
            >
              <div className="flex items-start justify-between gap-5">
                <div>
                  <p className="mb-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-main)]">Case Study</p>
                  <h3 id="case-study-title" className="text-2xl font-semibold tracking-[-0.022em] md:text-3xl">{activeCaseStudy.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  aria-label="Close case study"
                  className="clay-button flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--bg-main)] text-lg text-[var(--text-soft)]"
                >
                  <FiX aria-hidden="true" />
                </button>
              </div>

              <img src={activeCaseStudy.image} alt="" className="mt-6 aspect-[16/10] w-full rounded-xl border border-[var(--border-main)] object-cover" />

              <div className="mt-7 grid gap-5">
                {[
                  ["Problem", activeCaseStudy.caseStudy.problem],
                  ["My role", activeCaseStudy.caseStudy.role],
                  ["Process", activeCaseStudy.caseStudy.process],
                  ["Result", activeCaseStudy.caseStudy.result],
                ].map(([label, copy]) => (
                  <div key={label}>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-main)]">{label}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)] md:text-base">{copy}</p>
                  </div>
                ))}
              </div>

              {activeCaseStudy.caseStudy.insightViews && (
                <div className="mt-8 rounded-xl border border-[var(--border-main)] bg-[var(--bg-card-soft)] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-main)]">Data snapshot</p>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">Switch views to see data quality or satisfaction by session.</p>
                    </div>
                    <div className="flex gap-2">
                      {[["quality", "Data quality"], ["satisfaction", "Sessions"]].map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setActiveInsight(key)}
                          className={`clay-pill px-3 py-1.5 text-xs font-medium ${activeInsight === key ? "border-transparent bg-[var(--accent-main)] text-[var(--text-inverted)]" : "bg-[var(--bg-main)] text-[var(--text-soft)]"}`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mt-5 space-y-4">
                    {activeCaseStudy.caseStudy.insightViews[activeInsight].map((insight) => (
                      <div key={insight.label}>
                        <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                          <span className="text-[var(--text-soft)]">{insight.label}</span>
                          <strong className="text-[var(--accent-main)]">{insight.value}</strong>
                        </div>
                        <div className="h-2.5 overflow-hidden rounded-full bg-[var(--bg-soft)]">
                          <div className="h-full rounded-full bg-[var(--accent-main)]" style={{ width: `${insight.percent}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-2">
                {activeCaseStudy.tech.map((item) => (
                  <span key={item} className="rounded-full border border-[var(--border-main)] px-3 py-1 font-mono text-xs text-[var(--text-soft)]">{item}</span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {activeCaseStudy.demo && activeCaseStudy.demo !== "#" && (
                  <a data-goatcounter-click={`project-demo-${activeCaseStudy.title}`} href={activeCaseStudy.demo} target="_blank" rel="noopener noreferrer" className="clay-button-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium">
                    Open source material <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {activeCaseStudy.github && (
                  <a data-goatcounter-click={`project-github-${activeCaseStudy.title}`} href={activeCaseStudy.github} target="_blank" rel="noopener noreferrer" className="clay-button inline-flex items-center gap-2 bg-[var(--bg-main)] px-4 py-2.5 text-sm font-medium text-[var(--text-soft)]">
                    View GitHub <FiArrowUpRight aria-hidden="true" />
                  </a>
                )}
                {activeCaseStudy.docs?.map((doc, index) => (
                  <a data-goatcounter-click={`project-doc-${activeCaseStudy.title}-${doc.label}`}
                    key={doc.href}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${index === 0 ? "clay-button-primary" : "clay-button bg-[var(--bg-main)] text-[var(--text-soft)]"} inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium`}
                  >
                    <FiFileText aria-hidden="true" /> {doc.label} <FiArrowUpRight aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
