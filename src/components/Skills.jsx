import { useState } from "react";
import { skills } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

// Click a skill to highlight it; click again to clear.
export default function Skills() {
  const [active, setActive] = useState(null);
  return (
    <section id="skills" className="section">
      <SectionTitle title="Skills & Toolkit" subtitle="A growing toolkit for data, full stack development, and thoughtful interface design." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map(({ title, icon: Icon, items }, i) => (
          <Reveal key={title} delay={i * 90} className="h-full">
            <div className="group h-full rounded-2xl border border-[#d5dfe4] bg-[#f2fbfd] p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#97acc8] hover:shadow-lg hover:shadow-[#4c6079]/10 dark:border-white/10 dark:bg-navy">
            <div className="mb-5 flex items-center gap-3">
              <span className="rounded-xl bg-[#4c6079]/10 p-2.5 text-[#4c6079] dark:bg-white/10 dark:text-[#d1e4ff]"><Icon size={21} /></span>
              <h3 className="font-display text-base font-bold text-[#293b4d] dark:text-white">{title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <button key={s} onClick={() => setActive(active === s ? null : s)} aria-pressed={active === s}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 ${active === s ? "border-[#4c6079] bg-[#4c6079] text-white shadow-md shadow-[#4c6079]/20" : "border-[#d8e1e6] bg-white text-[#4b5560] hover:border-[#97acc8] hover:bg-[#d1e4ff]/50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"}`}>
                  {s}
                </button>
              ))}
            </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
