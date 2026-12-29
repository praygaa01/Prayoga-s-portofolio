"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import { navigation, siteConfig } from "@/content/site-config";

/** Follows the section that sits under the top third of the screen. */
function useActiveSection(enabled: boolean) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const { id } of navigation) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = "contact";
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [enabled]);
  return active;
}

export function Header() {
  const pathname = usePathname();
  const home = pathname === "/";
  const section = useActiveSection(home);
  const active = home ? section : pathname.startsWith("/work") ? "work" : null;
  const calm = useReducedMotion();
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 64rem)");
    const close = () => wide.matches && menu.current?.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-ink">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link href="/" className="font-[560] tracking-tight whitespace-nowrap transition-colors hover:text-lime">
          {siteConfig.name}
        </Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-1">
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  className="relative flex h-16 items-center px-3 text-[0.95rem] text-muted transition-colors hover:text-paper aria-[current]:text-paper"
                >
                  {label}
                  {active === id && (
                    <motion.span
                      layoutId="nav-marker"
                      transition={{ duration: calm ? 0 : 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                      className="absolute inset-x-3 -bottom-px h-0.5 bg-lime"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => menu.current?.showModal()}
          className="-mr-3 grid size-12 place-items-center lg:hidden"
        >
          <Menu aria-hidden="true" />
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink text-paper backdrop:bg-ink"
      >
        <div className="shell flex h-16 items-center justify-between border-b border-line">
          <span className="font-[560] tracking-tight">{siteConfig.name}</span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => menu.current?.close()}
            className="-mr-3 grid size-12 place-items-center"
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="shell py-6">
          <ul>
            {navigation.map(({ id, label }) => (
              <li key={id} className="border-b border-line">
                <Link
                  href={`/#${id}`}
                  onClick={() => menu.current?.close()}
                  className={`display block py-4 text-4xl ${active === id ? "text-lime" : ""}`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
