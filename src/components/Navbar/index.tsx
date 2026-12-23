"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FilmStrip, House, User } from "@phosphor-icons/react";
import { NAVBAR_ITEMS } from "@/constants/components";

const CHROMELESS_ROUTES = ["/auth/superadmin", "/superadmin"];

const ICONS = { "/": House, "/projects": FilmStrip, "/about": User };

// One glass pill. It floats over the top of the page on desktop and becomes a
// thumb-reachable tab bar on phones. About is the only light page.
export default function Navbar() {
  const pathname = usePathname();
  if (CHROMELESS_ROUTES.includes(pathname)) return null;

  const light = pathname === "/about";

  return (
    <nav
      aria-label="Main"
      className="pointer-events-none fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex justify-center md:absolute md:bottom-auto md:top-6"
    >
      <ul
        className={`pointer-events-auto flex rounded-full p-[5px] text-[15px] font-medium ${
          light ? "glass-light glass-bar text-umber" : "glass text-white"
        }`}
      >
        {NAVBAR_ITEMS.map(({ title, href }) => {
          const Icon = ICONS[href];
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex h-12 items-center gap-2 rounded-full px-[18px] transition-colors md:h-11 md:px-5 ${
                  light
                    ? active
                      ? "bg-white/60"
                      : "hover:bg-white/50"
                    : active
                    ? "bg-white/20"
                    : "hover:bg-white/20"
                }`}
              >
                <Icon size={20} aria-hidden className="md:hidden" />
                {title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
