import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = "rounded-full px-3 py-2 text-sm font-medium text-[#59636d] transition hover:bg-white hover:text-[#263746] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white";

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b border-[#d9e3e7]/80 bg-[#f2fbfd]/90 backdrop-blur-lg transition dark:border-white/10 dark:bg-ink/90 ${scrolled ? "shadow-sm shadow-[#4c6079]/5" : ""}`}>
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <a href="#home" className="flex items-center gap-2 font-sans text-base font-extrabold tracking-tight text-[#263746] dark:text-white"><span className="h-2.5 w-2.5 rounded-full bg-indigo-500" />{profile.name}</a>
        <div className="hidden items-center gap-1 rounded-full border border-[#d5dfe4] bg-[#e7eff2]/80 p-1 lg:flex dark:border-white/10 dark:bg-white/5">
          {navLinks.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className={link}>{l}</a>)}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="rounded-full p-2 text-slate-600 transition hover:bg-white dark:text-slate-300 dark:hover:bg-white/10" aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10 lg:hidden" aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="flex flex-col border-t border-[#d9e3e7] bg-[#f2fbfd] px-5 pb-4 pt-2 dark:border-white/10 dark:bg-ink lg:hidden">
          {navLinks.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className={link}>{l}</a>)}
        </div>
      )}
    </header>
  );
}
