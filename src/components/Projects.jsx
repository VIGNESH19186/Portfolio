import { useState } from "react";
import { projectCategories, projects } from "../data/portfolio";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  return (
    <section id="projects" className="section">
      <SectionTitle title="Projects" subtitle="Real projects from my coursework and self-study." />
      <Reveal className="mb-8 flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button key={c} onClick={() => setFilter(c)} aria-pressed={filter === c}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${filter === c ? "bg-indigo-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"}`}>
            {c}
          </button>
        ))}
      </Reveal>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => <ProjectCard key={p.title} project={p} />)}
      </div>
    </section>
  );
}
