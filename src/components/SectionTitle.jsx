import Reveal from "./Reveal";

export default function SectionTitle({ title, subtitle }) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <h2 className="font-display text-4xl font-bold tracking-tight text-[#303b47] dark:text-white sm:text-5xl">{title}</h2>
      {subtitle && <p className="mt-3 max-w-xl text-sm leading-6 text-[#687782] dark:text-slate-400 sm:text-base">{subtitle}</p>}
    </Reveal>
  );
}
