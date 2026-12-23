import type { CSSProperties } from "react";
import Reveal from "../Reveal";
import { EMAIL, SOCIALS } from "@/constants/components";

export default function Footer({ intro }: { intro?: string }) {
  return (
    <footer className="gutter relative pb-32 md:pb-10">
      {intro && <p className="mb-3.5 text-lg">{intro}</p>}
      <Reveal
        as="a"
        href={`mailto:${EMAIL}`}
        aria-label={EMAIL}
        className="email text-[clamp(1.875rem,6.6vw,6.125rem)] font-medium leading-[1.05] tracking-[-0.045em]"
      >
        {EMAIL.split("").map((letter, i) => (
          <span key={i} aria-hidden style={{ "--n": i } as CSSProperties}>
            {letter}
          </span>
        ))}
      </Reveal>
      <div className="mt-14 flex flex-wrap justify-between gap-x-10 gap-y-3 md:mt-20">
        <span>© 2026 Muhammad Rizki Al-Fathir</span>
        <ul className="flex flex-wrap gap-x-7">
          {SOCIALS.map(({ name, href }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="-my-2.5 inline-block py-2.5 underline underline-offset-4"
              >
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
