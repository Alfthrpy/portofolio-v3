"use client";

import { useEffect, useState } from "react";
import { projects } from "@/utils/datas";
import Feed from "./Feed";
import Player from "./Player";
import { useDemoPlayback } from "./useDemoPlayback";

export default function Projects() {
  const [index, setIndex] = useState(0);
  const { playing, toggle } = useDemoPlayback();

  // /projects#tenangin opens on that project. The feed is anchored natively.
  useEffect(() => {
    const sync = () => {
      const slug = window.location.hash.slice(1);
      const found = projects.findIndex((project) => project.slug === slug);
      if (found >= 0) setIndex(found);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <>
      <Player
        index={index}
        onSelect={setIndex}
        playing={playing}
        onToggle={toggle}
      />
      <Feed playing={playing} onToggle={toggle} />
    </>
  );
}
