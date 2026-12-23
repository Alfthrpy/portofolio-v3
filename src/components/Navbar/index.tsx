"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FilmStrip, House, User } from "@phosphor-icons/react";
import { NAVBAR_ITEMS } from "@/constants/components";

const CHROMELESS_ROUTES = ["/auth/superadmin", "/superadmin"];

const ICONS = { "/": House, "/projects": FilmStrip, "/about": User };

const EASE = "cubic-bezier(.3,1.25,.5,1)";

type Bubble = { left: number; right: number; forward: boolean };

// One glass pill. It floats over the top of the page on desktop and becomes a
// thumb-reachable tab bar on phones. About is the only light page.
export default function Navbar() {
  const pathname = usePathname();
  const list = useRef<HTMLUListElement>(null);
  // Set on press, so the bubble leaves before the next page has loaded.
  const [pressed, setPressed] = useState<string | null>(null);
  const [bubble, setBubble] = useState<Bubble | null>(null);

  const current = pressed ?? pathname;
  const index = NAVBAR_ITEMS.findIndex(({ href }) => href === current);

  useEffect(() => setPressed(null), [pathname]);

  useEffect(() => {
    const ul = list.current;
    if (!ul) return;
    const measure = () => {
      const item = ul.querySelectorAll("li")[index];
      if (!item) return setBubble(null);
      const left = item.offsetLeft;
      const right = ul.clientWidth - left - item.offsetWidth;
      setBubble((old) =>
        old && old.left === left && old.right === right
          ? old
          : { left, right, forward: !old || left > old.left }
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(ul);
    return () => observer.disconnect();
  }, [index]);

  if (CHROMELESS_ROUTES.includes(pathname)) return null;

  const light = pathname === "/about";

  const press = (event: MouseEvent, href: string) => {
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey;
    if (!newTab && href !== pathname) setPressed(href);
  };

  return (
    <nav
      aria-label="Main"
      className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex justify-center md:absolute md:bottom-auto md:top-6"
    >
      <ul
        ref={list}
        className={`pointer-events-auto relative flex rounded-full p-[5px] text-[15px] font-medium transition-colors duration-500 ${
          light ? "glass-light glass-bar text-umber" : "glass text-white"
        }`}
      >
        {bubble && (
          // The leading edge moves faster than the trailing one, so the bubble
          // stretches like a drop on its way to the next item.
          <span
            aria-hidden
            data-nav-bubble
            className={`absolute inset-y-[5px] rounded-full motion-reduce:!transition-none ${
              light
                ? "bg-white/60"
                : "bg-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,.3)]"
            }`}
            style={{
              left: bubble.left,
              right: bubble.right,
              transition: `left ${
                bubble.forward ? 560 : 320
              }ms ${EASE}, right ${
                bubble.forward ? 320 : 560
              }ms ${EASE}, background-color 500ms`,
            }}
          />
        )}
        {NAVBAR_ITEMS.map(({ title, href }, i) => {
          const Icon = ICONS[href];
          return (
            <li key={href} className="relative">
              <Link
                href={href}
                onClick={(event) => press(event, href)}
                aria-current={pathname === href ? "page" : undefined}
                className={`press flex h-12 items-center gap-2 rounded-full px-[18px] md:h-11 md:px-5 ${
                  i === index
                    ? !bubble && (light ? "bg-white/60" : "bg-white/20")
                    : light
                    ? "hover:bg-white/40"
                    : "hover:bg-white/10"
                }`}
              >
                <Icon
                  size={20}
                  weight={i === index ? "fill" : "regular"}
                  aria-hidden
                  className="md:hidden"
                />
                {title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
