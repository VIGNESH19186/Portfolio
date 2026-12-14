import { Download, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../data/portfolio";
import useTyping from "../hooks/useTyping";

export default function Hero() {
  const typed = useTyping(profile.roles);
  const social = "rounded-xl border border-[#cbd6dc] bg-white/70 p-2.5 text-[#4c6079] transition hover:border-indigo-300 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-indigo-300";

  return (
    <section id="home" className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="section relative flex min-h-[92vh] flex-col justify-center pt-32">
        <p className="mb-4 inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          <MapPin size={15} /> {profile.location}
        </p>
        <h1 className="font-display text-6xl font-bold tracking-tight text-[#303b47] dark:text-white sm:text-8xl">{profile.name}<span className="text-[#653d27]">.</span></h1>
        <p className="sr-only">{profile.headline}</p>
        <p className="mt-4 h-10 font-display text-2xl font-medium text-indigo-600 dark:text-indigo-300 sm:text-3xl" aria-hidden="true">
          {typed}<span className="caret" />
        </p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400">{profile.intro}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href={profile.resumeFile} download className="btn-ghost"><Download size={16} /> Download Resume</a>
          <a href="#contact" className="btn-ghost">Contact Me</a>
        </div>
        <div className="mt-8 flex gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" className={social} aria-label="GitHub profile"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={social} aria-label="LinkedIn profile"><Linkedin size={18} /></a>
        </div>
      </div>
    </section>
  );
}
