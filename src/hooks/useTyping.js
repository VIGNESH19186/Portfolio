import { useEffect, useState } from "react";

// Types each phrase, pauses, deletes it, then moves to the next one.
export default function useTyping(phrases, speed = 70, pause = 1600) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setText(phrases[0]); return; }
    const full = phrases[i % phrases.length];
    let delay = deleting ? speed / 2 : speed;
    if (!deleting && text === full) delay = pause;
    const t = setTimeout(() => {
      if (!deleting && text === full) setDeleting(true);
      else if (deleting && text === "") { setDeleting(false); setI((n) => n + 1); }
      else setText(full.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, i, phrases, speed, pause]);

  return text;
}
