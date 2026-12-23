"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Code, Pause, Play } from "@phosphor-icons/react";
import { projectMedia, projects } from "@/utils/datas";

const RAIL =
  "glass press flex h-[52px] w-[52px] items-center justify-center rounded-full";

type Props = { playing: boolean; onToggle: () => void };

// Phones: a snapping vertical feed, one project per screen.
export default function Feed({ playing, onToggle }: Props) {
  const feed = useRef<HTMLElement>(null);
  const [active, setActive] = useState(-1);

  // Only the project on screen downloads and plays its recording.
  useEffect(() => {
    const root = feed.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        });
      },
      { root, threshold: 0.6 }
    );
    root.querySelectorAll("section").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main
      ref={feed}
      className="no-scrollbar h-[100dvh] snap-y snap-mandatory overflow-y-auto overscroll-contain text-white md:hidden"
    >
      <h1 className="sr-only">Projects</h1>
      {projects.map((project, i) => {
        const media = projectMedia(project.slug);
        return (
          <section
            key={project.slug}
            id={project.slug}
            data-index={i}
            data-off={active !== -1 && i !== active}
            className="relative h-[100dvh] snap-start snap-always overflow-hidden"
          >
            <Image
              src={media.ambient}
              alt=""
              fill
              unoptimized
              className="object-cover"
            />
            <div className="absolute -left-1 -right-1 -top-3.5 h-[68%] [mask-image:linear-gradient(to_bottom,#000_68%,transparent_100%)]">
              <Image
                src={media.image}
                alt={`${project.name} screenshot`}
                fill
                sizes="260vw"
                className="object-cover"
                style={{ objectPosition: project.focus }}
              />
              {project.demo && playing && i === active && (
                <Image
                  src={media.demo}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover"
                  style={{ objectPosition: project.focus }}
                />
              )}
            </div>
            <div className="absolute inset-x-0 bottom-0 h-[52%] bg-[linear-gradient(to_top,rgba(10,10,10,.66)_30%,transparent)]" />

            <div className="absolute inset-x-0 bottom-[104px] flex flex-col gap-2 px-5">
              <div className="feed-item -mr-1.5 mb-1 flex flex-col gap-3 self-end">
                {project.demo && (
                  <button
                    type="button"
                    aria-label={playing ? "Pause demo" : "Play demo"}
                    onClick={onToggle}
                    className={RAIL}
                  >
                    {playing ? (
                      <Pause
                        key="pause"
                        size={22}
                        weight="fill"
                        className="pop"
                      />
                    ) : (
                      <Play
                        key="play"
                        size={22}
                        weight="fill"
                        className="pop"
                      />
                    )}
                  </button>
                )}
                {project.web && (
                  <a
                    href={project.web}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Visit ${project.name}`}
                    className={RAIL}
                  >
                    <ArrowUpRight size={22} />
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} source code`}
                    className={RAIL}
                  >
                    <Code size={22} />
                  </a>
                )}
              </div>
              <h2 className="feed-item text-[34px] font-medium leading-[1.05] tracking-[-0.035em] [--i:60]">
                {project.name}
              </h2>
              <p className="feed-item text-pretty text-base leading-[1.45] [--i:120]">
                {project.desc}
              </p>
              <p className="feed-item text-sm leading-[1.4] text-white/80 [--i:180]">
                {project.stack}
              </p>
            </div>
          </section>
        );
      })}
    </main>
  );
}
