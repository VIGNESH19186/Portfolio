import { GraduationCap, MapPin } from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="section">
      <SectionTitle title="About me" />
      <div className="grid gap-8 md:grid-cols-5">
        <Reveal className="space-y-4 text-lg leading-relaxed md:col-span-3">
          {profile.about.map((p) => <p key={p}>{p}</p>)}
        </Reveal>
        <Reveal delay={120} className="card space-y-4 md:col-span-2">
          <p className="flex items-start gap-3"><GraduationCap className="mt-0.5 shrink-0 text-indigo-500" size={20} /> B.Tech Information Technology (Data Analytics), Alliance University</p>
          <p className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0 text-indigo-500" size={20} /> {profile.location}</p>
        </Reveal>
      </div>
    </section>
  );
}
