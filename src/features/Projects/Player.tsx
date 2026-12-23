"use client";

import { useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react";
import { projectMedia, projects } from "@/utils/datas";

const BAR =
  "glass absolute bottom-[18px] flex gap-0.5 whitespace-nowrap rounded-full p-[5px]";
const ROUND =
  "press flex h-[46px] w-[46px] items-center justify-center rounded-full hover:bg-white/20";
const TEXT =
  "press flex h-[46px] items-center rounded-full px-[18px] font-medium hover:bg-white/20";

type Props = {
  index: number;
  onSelect: (index: number) => void;
  playing: boolean;
  onToggle: () => void;
};

// Desktop: one project fills the stage, and its own colours light the room.
export default function Player({ index, onSelect, playing, onToggle }: Props) {
  // Only mount ambient layers that have been visited, so they can cross-fade.
  const [seen, setSeen] = useState([index]);
  if (!seen.includes(index)) setSeen([...seen, index]);

  const total = projects.length;

  // The last project stays underneath while the next one slides over it.
  const [step, setStep] = useState({ index, previous: null, from: "0px" });
  if (step.index !== index) {
    const wraps = Math.abs(index - step.index) === total - 1;
    const forward = index > step.index !== wraps;
    setStep({ index, previous: step.index, from: forward ? "72px" : "-72px" });
  }
  const previous = projects[step.previous];
  const from = { "--from": step.from } as CSSProperties;
  const current = projects[index];
  const media = projectMedia(current.slug);
  const showDemo = playing && current.demo;

  return (
    <div className="gutter relative hidden min-h-screen flex-col items-center gap-6 overflow-hidden pb-7 pt-[102px] text-white md:flex">
      {projects.map(
        ({ slug }, i) =>
          seen.includes(i) && (
            <Image
              key={slug}
              src={projectMedia(slug).ambient}
              alt=""
              width={640}
              height={360}
              unoptimized
              className={`absolute inset-0 h-full w-full scale-[1.08] object-cover transition-opacity duration-[900ms] motion-reduce:transition-none ${
                i === index ? "drift opacity-100" : "opacity-0"
              }`}
            />
          )
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/50" />

      <main className="relative flex w-[min(100%,max(520px,(100vh-344px)*1.95))] flex-col gap-[22px]">
        <div className="relative aspect-[1.95] w-full overflow-hidden rounded-[28px] bg-[#111] shadow-[0_40px_110px_rgba(0,0,0,.34)]">
          {previous && (
            <Image
              key={`${previous.slug}-previous`}
              src={projectMedia(previous.slug).image}
              alt=""
              fill
              sizes="(max-width: 1200px) 92vw, 1200px"
              className="object-cover object-top"
            />
          )}
          <Image
            key={current.slug}
            src={media.image}
            alt={`${current.name} screenshot`}
            fill
            priority
            sizes="(max-width: 1200px) 92vw, 1200px"
            className="slide-in object-cover object-top"
            style={from}
          />
          {showDemo && (
            <Image
              key={media.demo}
              src={media.demo}
              alt={`${current.name} demo recording`}
              fill
              unoptimized
              className="slide-in object-cover object-top"
              style={from}
            />
          )}
          {/* These three never move, so clicking Next repeatedly is safe. The
              links sit in their own corner, away from that spot. */}
          <div className={`${BAR} left-1/2 -translate-x-1/2`}>
            <button
              type="button"
              aria-label="Previous project"
              onClick={() => onSelect((index + total - 1) % total)}
              className={ROUND}
            >
              <CaretLeft size={22} />
            </button>
            <button
              type="button"
              aria-label={showDemo ? "Pause demo" : "Play demo"}
              disabled={!current.demo}
              onClick={onToggle}
              className={`${ROUND} disabled:pointer-events-none disabled:opacity-30`}
            >
              {showDemo ? (
                <Pause key="pause" size={22} weight="fill" className="pop" />
              ) : (
                <Play key="play" size={22} weight="fill" className="pop" />
              )}
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => onSelect((index + 1) % total)}
              className={ROUND}
            >
              <CaretRight size={22} />
            </button>
          </div>
          {(current.web || current.repo) && (
            <div className={`${BAR} right-[18px]`}>
              {current.web && (
                <a
                  href={current.web}
                  target="_blank"
                  rel="noreferrer"
                  className={TEXT}
                >
                  Visit
                </a>
              )}
              {current.repo && (
                <a
                  href={current.repo}
                  target="_blank"
                  rel="noreferrer"
                  className={TEXT}
                >
                  Code
                </a>
              )}
            </div>
          )}
        </div>

        <div aria-live="polite">
          <div
            key={current.slug}
            style={from}
            className="slide-in flex min-h-[104px] flex-wrap items-start justify-between gap-x-12 gap-y-2.5"
          >
            <h1 className="text-[clamp(2.125rem,3.6vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              {current.name}
            </h1>
            <div className="flex flex-[0_1_540px] flex-col gap-1.5 text-base leading-normal">
              <p className="text-pretty">{current.desc}</p>
              <p className="text-[15px] text-white/80">{current.stack}</p>
            </div>
          </div>
        </div>
      </main>

      <div
        role="group"
        aria-label="All projects"
        className="no-scrollbar relative mt-auto flex max-w-full gap-2 overflow-x-auto p-1"
      >
        <span
          aria-hidden
          className="pointer-events-none absolute left-1 top-1 z-10 h-[52px] w-[88px] rounded-xl ring-2 ring-white transition-transform duration-500 ease-[cubic-bezier(.3,1.25,.5,1)] motion-reduce:transition-none"
          style={{ transform: `translateX(${index * 96}px)` }}
        />
        {projects.map((project, i) => (
          <button
            key={project.slug}
            type="button"
            aria-label={project.name}
            aria-pressed={i === index}
            onClick={() => onSelect(i)}
            className={`relative h-[52px] w-[88px] shrink-0 overflow-hidden rounded-xl transition-opacity ${
              i === index ? "" : "opacity-60 hover:opacity-100"
            }`}
          >
            <Image
              src={projectMedia(project.slug).image}
              alt=""
              fill
              sizes="100px"
              className="object-cover"
              style={{ objectPosition: project.focus }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
