import { Briefcase } from "lucide-react";
import { experience } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionTitle title="Experience" />
      <div className="space-y-6 border-l-2 border-indigo-500/30 pl-6 sm:pl-8">
        {experience.map((e) => (
          <Reveal key={e.role + e.org} className="relative">
            <span className="absolute -left-[2.15rem] top-1 rounded-full bg-indigo-500 p-1.5 text-white sm:-left-[2.65rem]"><Briefcase size={14} /></span>
            <div className="card">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{e.role}</h3>
              <p className="text-indigo-600 dark:text-indigo-300">{e.org} · {e.duration}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-slate-600 dark:text-slate-400">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
