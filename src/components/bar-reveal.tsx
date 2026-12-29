"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { bars, maxValue } from "@/lib/signal";

const STRIPS = 34;

/** Uncovers a picture bar by bar. Each strip waits as long as one real value is high. */
export function BarReveal({ children, seed = 0, className = "" }: { children: ReactNode; seed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<"off" | "covered" | "open">("off");

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only pictures that are still below the screen are covered, so nothing visible ever blinks.
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase("open");
          observer.disconnect();
        } else if (first) setPhase("covered");
        first = false;
      },
      { rootMargin: "0px 0px -22% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {children}
      {phase !== "off" && (
        <div aria-hidden="true" className="pointer-events-none absolute -inset-px z-10 flex">
          {Array.from({ length: STRIPS }, (_, i) => {
            const value = bars[(238 + seed * 23 + i) % bars.length].value / maxValue;
            return (
              <span
                key={i}
                className="-mr-px flex-1 origin-top bg-ink"
                style={{
                  transform: phase === "open" ? "scaleY(0)" : "scaleY(1)",
                  transition: `transform ${0.55 + value * 0.6}s cubic-bezier(0.7, 0, 0.15, 1) ${i * 14}ms`,
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
