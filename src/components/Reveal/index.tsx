"use client";

import { useEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";

type Props = {
  as?: ElementType;
  className?: string;
  /** Bring the direct children in one after another. */
  stagger?: boolean;
  children: ReactNode;
  [prop: string]: unknown;
};

// Eases content in when it scrolls into view. Content is only hidden once the
// script runs and only below the fold, so it can never stay invisible.
export default function Reveal({
  as: Tag = "div",
  className = "",
  stagger = false,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.reveal = "wait";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "in";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`${stagger ? "stagger " : ""}${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
