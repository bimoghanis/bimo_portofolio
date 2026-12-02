/* Project list shared by the portfolio and the 解放 game mode. */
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

export const projects = [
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
    featured: 4,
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
