// ============================================================
//  EDIT THIS FILE to update your whole portfolio.
//  Empty strings ("") are placeholders: related buttons/links stay hidden
//  until you fill them in.
// ============================================================
import { BarChart3, Code2, Palette, Wrench } from "lucide-react";

export const profile = {
  name: "Vignesh K",
  location: "Bengaluru, India",
  roles: ["Aspiring Data Analyst", "Full Stack Developer"],
  headline: "Aspiring Data Analyst | Full Stack Developer",
  intro:
    "I'm an Information Technology student in Bengaluru who turns raw data into clear insights and builds web apps people can use.",
  about: [
    "I'm a B.Tech Information Technology (Data Analytics) student at Alliance University, Bengaluru, interested in Data Analytics and Full Stack Development.",
    "I like solving real-world problems with data analysis and web development: cleaning messy datasets, finding patterns, and presenting them in dashboards and apps that are easy to understand.",
  ],
  email: "vignesh.k4057@gmail.com",
  phone: "8310598254",
  github: "https://github.com/VIGNESH19186",
  linkedin: "https://linkedin.com/in/vignesh-k-71bb6236a",
  resumeFile: "/resume.pdf", // replace public/resume.pdf with your real resume (same file name)
  // Optional: paste a Formspree (or similar) endpoint to receive form messages by email.
  formEndpoint: "",
};

export const skills = [
  {
    title: "Data Analytics",
    icon: BarChart3,
    items: ["Python", "SQL", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Power BI", "Excel"],
  },
  { title: "Full Stack Development", icon: Code2, items: ["HTML", "CSS", "JavaScript", "Python", "Flask", "FastAPI", "Vercel", "Render"] },
  { title: "Design", icon: Palette, items: ["Figma", "Canva"] },
  { title: "Tools & Databases", icon: Wrench, items: ["Git", "GitHub", "MySQL"] },
];

// category must match one of the values in projectCategories
export const projectCategories = ["All", "Data Analytics", "GIS"];

export const projects = [
  {
    title: "Flipkart E-Commerce Data Analytics",
    category: "Data Analytics",
    description:
      "Analysis of e-commerce data covering data cleaning and exploratory data analysis, with SQL queries and Power BI reporting.",
    tech: ["Python", "SQL", "Power BI"],
    github: "https://github.com/VIGNESH19186/flipkart_data_analysis",
    live: "",
    image: "", // e.g. "/images/flipkart.png" (put the file in public/images/)
  },
  {
    title: "Global AI Usage Analytics",
    category: "Data Analytics",
    description:
      "Exploration of global AI adoption and usage trends, looking at usage patterns and industry-level insights.",
    tech: ["Python", "SQL", "Plotly"],
    github: "", // add repository link
    live: "",
    image: "",
  },
  {
    title: "LandSetu",
    category: "GIS",
    description:
      "A GIS-based land governance interoperability solution. Add its purpose, key features and technologies here.",
    tech: ["GIS"], // add the technologies you used
    github: "",
    live: "",
    image: "",
  },
  // Add more projects by copying a block above.
];

export const experience = [
  {
    role: "Frontend Development Intern",
    org: "Thiranex",
    duration: "1 month",
    points: ["Add your responsibilities and what you built here."],
  },
];

export const education = [
  {
    degree: "B.Tech Information Technology (Data Analytics)",
    school: "Alliance University, Bengaluru",
    detail: "CGPA: 8.2/10",
  },
];

export const navLinks = ["About", "Skills", "Projects", "Experience", "Education", "Resume", "Contact"];
