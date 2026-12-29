"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import { bars, maxValue, peakIndex, PROVINCES } from "@/lib/signal";

type Props = {
  /** 0 = bars standing on a baseline, 1 = waveform around the centre. */
  morph: MotionValue<number>;
  /** Index of the bar being played, or -1. */
  playhead?: () => number;
  onHover?: (index: number | null) => void;
  className?: string;
};

const LIME = [197, 236, 79];
const PAPER = [244, 244, 244];
const REST = [84, 89, 100];

const mix = (a: number[], b: number[], t: number) =>
  `rgb(${a.map((value, i) => Math.round(value + (b[i] - value) * t)).join(",")})`;

export function SignalCanvas({ morph, playhead, onHover, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let gap = 0;
    let pitch = 0;
    let frame = 0;
    let visible = false;
    let hovered = -1;
    let pointer = -1;
    let born = 0;

    const positionOf = (i: number) => i * pitch + Math.floor(i / PROVINCES) * gap;

    const draw = (now: number) => {
      frame = 0;
      if (!born) born = now;
      const age = calm ? 10 : (now - born) / 1000;
      const m = morph.get();
      const playing = playhead?.() ?? -1;
      const hoveredGroup = hovered >= 0 ? bars[hovered].group : -1;

      context.clearRect(0, 0, width, height);
      const barWidth = Math.max(pitch * 0.62, 0.7);

      for (let i = 0; i < bars.length; i++) {
        const bar = bars[i];
        const grown = Math.min(Math.max((age - i * 0.0022) / 0.7, 0), 1);
        const eased = 1 - (1 - grown) ** 4;
        const size = (bar.value / maxValue) * eased;
        const breath = calm ? 1 : 0.8 + 0.2 * Math.sin(age * 2.2 + i * 0.24);

        const barHeight = size * height * 0.97;
        const waveHeight = size * height * 0.94 * breath;
        const h = Math.max(barHeight + (waveHeight - barHeight) * m, 1);
        const top = (height - barHeight) * (1 - m) + ((height - waveHeight) / 2) * m;
        const x = positionOf(i);

        let colour = mix(REST, PAPER, 0);
        if (bar.group === hoveredGroup) colour = mix(REST, PAPER, 0.75);
        if (pointer >= 0) {
          const near = Math.max(0, 1 - Math.abs(x - pointer) / 90);
          if (near > 0) colour = mix(bar.group === hoveredGroup ? [205, 206, 208] : REST, LIME, near * near * 0.75);
        }
        if (playing >= 0) {
          const behind = playing - i;
          colour = behind >= 0 && behind < 26 ? mix(LIME, REST, behind / 26) : mix(REST, PAPER, 0);
        } else if (i === hovered || (hovered < 0 && i === peakIndex && m < 0.5)) {
          colour = mix(LIME, LIME, 0);
        }
        context.fillStyle = colour;
        context.fillRect(x, top, i === hovered || i === peakIndex ? Math.max(barWidth, 2) : barWidth, h);
      }

      const moving = !calm && (age < 2.2 || m > 0.02);
      if (visible && (moving || playing >= 0)) request();
    };

    const request = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 3);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      gap = width < 640 ? 4 : 14;
      pitch = (width - gap * 9) / bars.length;
      request();
    };

    const move = (event: PointerEvent) => {
      if (!onHover) return;
      pointer = event.clientX - canvas.getBoundingClientRect().left;
      let best = 0;
      for (let i = 1; i < bars.length; i++) {
        if (Math.abs(positionOf(i) + pitch / 2 - pointer) < Math.abs(positionOf(best) + pitch / 2 - pointer)) best = i;
      }
      if (best !== hovered) {
        hovered = best;
        onHover(best);
      }
      request();
    };

    const leave = () => {
      pointer = -1;
      hovered = -1;
      onHover?.(null);
      request();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request();
    });
    viewObserver.observe(canvas);
    const unsubscribe = morph.on("change", request);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      viewObserver.disconnect();
      unsubscribe();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [morph, playhead, onHover]);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} style={{ touchAction: "pan-y" }} />;
}
