"use client";

import { useEffect, useState } from "react";

// Demos play by themselves unless the visitor prefers reduced motion.
export function useDemoPlayback() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return { playing, toggle: () => setPlaying((value) => !value) };
}
