"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  as?: "h1" | "h2" | "h3" | "p";
  children: string;
  className?: string;
  /** "tune" widens each letter into place when seen. "press" squeezes letters near the pointer. */
  effect?: "tune" | "press";
};

/**
 * Headings that move like the bars: every letter has its own width.
 * Each letter keeps the space it needs at full width, so nothing around it ever moves.
 */
type Letter = { letter: string; width: number };

export function Kinetic({ as: Tag = "h2", children: text, className = "", effect = "tune" }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<Letter[][] | null>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let measured = 0;

    const split = () => {
      const size = parseFloat(getComputedStyle(element).fontSize);
      const range = document.createRange();
      const found: Letter[][] = [];
      let top = Number.NaN;
      let end = 0;
      for (const word of element.querySelectorAll<HTMLElement>("[data-word]")) {
        const node = word.firstChild;
        if (!node) continue;
        const starts = [...(word.textContent ?? "")].map((_, k) => {
          range.setStart(node, k);
          range.setEnd(node, k + 1);
          return range.getBoundingClientRect();
        });
        if (Math.abs(word.offsetTop - top) < 4) {
          found[found.length - 1].push({ letter: "\u00a0", width: (starts[0].left - end) / size });
        } else found.push([]);
        top = word.offsetTop;
        end = starts[starts.length - 1].right;
        [...(word.textContent ?? "")].forEach((letter, k) => {
          const next = starts[k + 1]?.left ?? end;
          found[found.length - 1].push({ letter, width: (next - starts[k].left) / size });
        });
      }
      measured = window.innerWidth;
      if (found.length) setLines(found);
    };

    const resized = () => {
      if (window.innerWidth === measured) return;
      setLines(null);
      requestAnimationFrame(() => requestAnimationFrame(() => !cancelled && split()));
    };

    void document.fonts.ready.then(() => !cancelled && split());
    window.addEventListener("resize", resized);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOn(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -14% 0px" },
    );
    observer.observe(element);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", resized);
      observer.disconnect();
    };
  }, [text]);

  useEffect(() => {
    const element = ref.current;
    if (effect !== "press" || !lines || !element || !window.matchMedia("(hover: hover)").matches) return;
    const letters = [...element.querySelectorAll<HTMLElement>("[data-letter]")];
    const home = letters.map((letter) => {
      const box = letter.getBoundingClientRect();
      return { x: box.left + box.width / 2, y: box.top + window.scrollY + box.height / 2 };
    });
    const now = letters.map(() => 0);
    let pointer = { x: -9999, y: -9999 };
    let frame = 0;

    const draw = () => {
      frame = 0;
      let moving = false;
      letters.forEach((letter, i) => {
        const distance = Math.hypot(home[i].x - pointer.x, home[i].y - pointer.y);
        const goal = Math.max(0, 1 - distance / 260) ** 1.5;
        const next = now[i] + (goal - now[i]) * 0.16;
        if (Math.abs(next - now[i]) > 0.002) moving = true;
        now[i] = next;
        letter.style.fontStretch = `${112 - next * 46}%`;
        letter.style.fontWeight = `${Math.round(560 + next * 300)}`;
      });
      if (moving) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || window.scrollY > window.innerHeight) return;
      pointer = { x: event.clientX, y: event.clientY + window.scrollY };
      if (!frame) frame = requestAnimationFrame(draw);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
    };
  }, [effect, lines]);

  let count = 0;
  const heading = Tag !== "p";
  return (
    <Tag className={className} aria-label={heading ? text : undefined}>
      {!heading && <span className="sr-only">{text}</span>}
      <span ref={ref} aria-hidden="true" className={`block ${effect === "tune" && lines ? "tune" : ""} ${on ? "is-on" : ""}`}>
        {lines
          ? lines.map((line, row) => (
              <span key={row} className="block whitespace-nowrap">
                {line.map(({ letter, width }, i) => (
                  <span
                    key={i}
                    data-letter
                    className="inline-block"
                    style={{ width: `${width}em`, transitionDelay: `${count++ * 16}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            ))
          : text.split(" ").map((word, i) => (
              <span key={i}>
                {i > 0 && " "}
                <span data-word>{word}</span>
              </span>
            ))}
      </span>
    </Tag>
  );
}
