"use client";
import { useEffect, useState } from "react";

export default function RotatingWord({ words, interval = 2800 }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);
  return (
    <span className="rotator" aria-live="polite">
      <span key={i} className="rotator__word">{words[i]}</span>
    </span>
  );
}
