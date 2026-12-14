import { useState } from "react";
import { Github, Linkedin, Mail, Phone, Send, UserRound } from "lucide-react";
import { profile } from "../data/portfolio";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const validate = ({ name, email, message }) => {
  const e = {};
  if (name.trim().length < 2) e.name = "Enter your name (at least 2 characters).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Enter a valid email address.";
  if (message.trim().length < 10) e.message = "Write a message of at least 10 characters.";
  return e;
};

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // sending | sent | error | mailto | noroute

  const set = (k) => (ev) => setForm({ ...form, [k]: ev.target.value });

  const submit = async (ev) => {
    ev.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (profile.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(profile.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(form) });
        if (!res.ok) throw new Error();
        setStatus("sent"); setForm({ name: "", email: "", message: "" });
      } catch { setStatus("error"); }
    } else if (profile.email) {
      const body = `${form.message}\n\nFrom: ${form.name} (${form.email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio message from " + form.name)}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
    } else setStatus("noroute");
  };

  const field = (k, label, props = {}) => (
    <div>
      <label htmlFor={k} className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-200">{label}</label>
      {k === "message" ? <textarea id={k} rows={5} value={form[k]} onChange={set(k)} className="input" {...props} /> : <input id={k} value={form[k]} onChange={set(k)} className="input" {...props} />}
      {errors[k] && <p role="alert" className="mt-1 text-sm text-rose-500">{errors[k]}</p>}
    </div>
  );

  const item = "card card-hover flex items-center gap-3 !p-4 text-sm font-medium";

  return (
    <section id="contact" className="section">
      <SectionTitle title="Contact" subtitle="Open to internships and entry-level roles in data analytics and full stack development." />
      <div className="grid gap-8 md:grid-cols-5">
        <Reveal className="space-y-3 md:col-span-2">
          <div className={item}><UserRound size={18} className="text-indigo-500" /> VIGNESH K</div>
          {profile.phone && <a href={`tel:${profile.phone}`} className={item}><Phone size={18} className="text-indigo-500" /> {profile.phone}</a>}
          {profile.email && <a href={`mailto:${profile.email}`} className={item}><Mail size={18} className="text-indigo-500" /> {profile.email}</a>}
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={item}><Linkedin size={18} className="text-indigo-500" /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={item}><Github size={18} className="text-indigo-500" /> GitHub</a>
        </Reveal>
        <Reveal delay={120} className="md:col-span-3">
          <form onSubmit={submit} noValidate className="card space-y-4">
            {field("name", "Name", { autoComplete: "name" })}
            {field("email", "Email", { type: "email", autoComplete: "email" })}
            {field("message", "Message")}
            <button type="submit" disabled={status === "sending"} className="btn-primary"><Send size={16} /> {status === "sending" ? "Sending…" : "Send message"}</button>
            <p aria-live="polite" className="text-sm text-slate-600 dark:text-slate-400">
              {status === "sent" && "Message sent. Thank you!"}
              {status === "error" && "Message could not be sent. Please try again or use LinkedIn."}
              {status === "mailto" && "Your email app should open with the message ready to send."}
              {status === "noroute" && "Your message is valid, but sending isn't set up yet. Add your email or a form endpoint in src/data/portfolio.js."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
