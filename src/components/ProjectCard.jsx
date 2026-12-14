import { ExternalLink, Github, ImageIcon } from "lucide-react";

export default function ProjectCard({ project }) {
  const { title, description, tech, github, live, image } = project;
  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden !p-0">
      {image ? (
        <img src={image} alt={`${title} screenshot`} loading="lazy" className="h-44 w-full object-cover" />
      ) : (
        <div className="flex h-44 items-center justify-center bg-gradient-to-br from-indigo-500/15 to-violet-500/15 text-indigo-400" aria-label="Screenshot placeholder">
          <ImageIcon size={34} />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>
        <div className="mt-4 flex flex-wrap gap-2">{tech.map((t) => <span key={t} className="chip">{t}</span>)}</div>
        <div className="mt-5 flex gap-3">
          {github && <a href={github} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2"><Github size={15} /> Code</a>}
          {live && <a href={live} target="_blank" rel="noreferrer" className="btn-ghost !px-4 !py-2"><ExternalLink size={15} /> Live</a>}
        </div>
      </div>
    </article>
  );
}
