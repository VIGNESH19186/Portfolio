import { Download, FileText } from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <SectionTitle title="Resume" />
      <Reveal className="card flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="rounded-xl bg-indigo-500/10 p-3 text-indigo-500"><FileText size={26} /></span>
          <p className="max-w-md text-slate-600 dark:text-slate-400">Download my resume for details on my education, skills, projects and internship.</p>
        </div>
        <a href={profile.resumeFile} download="Vignesh_K_Resume.pdf" className="btn-primary shrink-0"><Download size={16} /> Download Resume</a>
      </Reveal>
    </section>
  );
}
