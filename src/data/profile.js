/* Skills and education shared by the portfolio and the 解放 game mode. */
export const skillGroups = [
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

export const education = [
  {
    title: "Telkom University",
    degree: "Bachelor of Computer Science in Informatics (S.Kom.)",
    duration: "Aug 2024 – 2026",
    location: "Bandung, West Java",
    badge: "GPA 3.71 / 4.00",
    badgeColor: "var(--accent-main)",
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
    badgeColor: "var(--accent-main)",
    detail: "Three live evening sessions (9 hours) on building and using AI agents for data analysis, finished with a graded final project.",
  },
];
