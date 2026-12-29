"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

const format = (value: number) => Math.round(value).toLocaleString("en-US");

/** Counts up once when seen. The real number is in the HTML from the start. */
export function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.8 });
  const calm = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!seen || calm || !element) return;
    const controls = animate(value * 0.6, value, {
      duration: 1.1,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (current) => {
        element.textContent = format(current);
      },
    });
    return () => {
      controls.stop();
      element.textContent = format(value);
    };
  }, [seen, calm, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {format(value)}
    </span>
  );
}
