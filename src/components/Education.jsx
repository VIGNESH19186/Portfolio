import { GraduationCap } from "lucide-react";
import { education } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Education() {
  return (
    <section id="education" className="section">
      <SectionTitle title="Education" />
      {education.map((e) => (
        <Reveal key={e.degree} className="card flex items-start gap-4">
          <span className="rounded-xl bg-indigo-500/10 p-3 text-indigo-500"><GraduationCap size={24} /></span>
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">{e.degree}</h3>
            <p className="text-slate-600 dark:text-slate-400">{e.school}</p>
            <p className="mt-1 font-semibold text-indigo-600 dark:text-indigo-300">{e.detail}</p>
          </div>
        </Reveal>
      ))}
    </section>
  );
}
