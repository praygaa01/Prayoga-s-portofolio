"use client";

import { useEffect, useRef } from "react";
import { readField } from "@/lib/field";
import { bars, maxValue, peakIndex, PROVINCES } from "@/lib/signal";

/**
 * The signature of the site: the hero's 340 bars never leave the page.
 *
 * Elements with data-stage="hero | proof | wave | message" are places where the bars
 * land and take a shape. Between them the bars rest as a ruler on the right edge that
 * shows how far you have scrolled. Every move is tied to the scroll position.
 */
const N = bars.length;
const SIZE = 8; // x, y, length, thickness, angle, red, green, blue
const PAD = 140; // extra canvas above and below the screen
const HEADER = 64;

const LIME = [197, 236, 79];
const REST = [84, 89, 100];
const UP = Math.PI / 2;

/** $34.81, $7.48 and $0.69 shared out over 340 bars: about $0.13 each. */
const ROWS = [275, 59, 6];

const clamp = (value: number, low = 0, high = 1) => Math.min(Math.max(value, low), high);
const smooth = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const noise = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const random = Array.from({ length: N }, (_, i) => noise(i));
const random2 = Array.from({ length: N }, (_, i) => noise(i + 1000));

type Box = { left: number; top: number; width: number; height: number };
type StageName = "hero" | "proof" | "wave" | "message" | "ruler";
type Stop = { name: StageName; box: Box | null; from: number; to: number };

export function SignalField() {
  const pageRef = useRef<HTMLCanvasElement>(null);
  const screenRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const page = pageRef.current;
    const screen = screenRef.current;
    const onPage = page?.getContext("2d");
    const onScreen = screen?.getContext("2d");
    if (!page || !screen || !onPage || !onScreen) return;

    const field = readField();
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const a = new Float32Array(N * SIZE);
    const b = new Float32Array(N * SIZE);
    const typed = new Float32Array(N);

    let stages: { name: StageName; element: HTMLElement }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let born = 0;
    let lead = window.scrollY; // scroll position that eases after the real one
    let previousScroll = window.scrollY;
    let speed = 0;
    let wasResting: boolean | null = null;

    const put = (
      out: Float32Array,
      i: number,
      x: number,
      y: number,
      length: number,
      thickness: number,
      angle: number,
      colour: number[],
      tint: number[] = colour,
      amount = 0,
    ) => {
      const o = i * SIZE;
      out[o] = x;
      out[o + 1] = y;
      out[o + 2] = length;
      out[o + 3] = thickness;
      out[o + 4] = angle;
      for (let c = 0; c < 3; c++) out[o + 5 + c] = colour[c] + (tint[c] - colour[c]) * amount;
    };

    const poseHero = (out: Float32Array, box: Box, age: number) => {
      const gap = box.width < 640 ? 4 : 14;
      const pitch = (box.width - gap * 9) / N;
      const thickness = Math.max(pitch * 0.62, 0.8);
      const m = field.morph;
      const group = field.hover >= 0 ? bars[field.hover].group : -1;
      for (let i = 0; i < N; i++) {
        const bar = bars[i];
        const grown = calm ? 1 : 1 - (1 - clamp((age - i * 0.0022) / 0.7)) ** 4;
        const size = (bar.value / maxValue) * grown * box.height * 0.96;
        const breath = calm ? 1 : 1 - m * (0.2 - 0.2 * Math.sin(age * 2.2 + i * 0.24));
        const length = Math.max(size * breath, 1);
        const y = box.top + (box.height - length / 2) * (1 - m) + (box.height / 2) * m;
        const x = box.left + i * pitch + Math.floor(i / PROVINCES) * gap + thickness / 2;
        const near = field.hover >= 0 ? Math.max(0, 1 - Math.abs(i - field.hover) / 16) : 0;
        const marked = i === field.hover || (field.hover < 0 && i === peakIndex && m < 0.5);
        put(
          out, i, x, y, length, marked ? Math.max(thickness, 2) : thickness, UP,
          bar.group === group ? [205, 206, 208] : REST, LIME, marked ? 1 : near * near * 0.7,
        );
      }
    };

    const poseProof = (out: Float32Array, box: Box) => {
      const pitch = box.width / ROWS[0];
      const thickness = Math.max(pitch * 0.6, 0.8);
      const lane = box.height / 3;
      let i = 0;
      ROWS.forEach((count, row) => {
        for (let k = 0; k < count; k++, i++) {
          const length = Math.min(lane * (box.width < 640 ? 0.3 : 0.4), 84);
          const y = box.top + lane * (row + 1) - length / 2 - lane * 0.12;
          put(out, i, box.left + k * pitch + thickness / 2, y, length, thickness, UP, row === 2 ? LIME : row === 1 ? [168, 172, 180] : REST);
        }
      });
    };

    const poseRuler = (out: Float32Array, progress: number) => {
      const margin = clamp(width * 0.04, 20, 64) * 0.78;
      const top = HEADER + 20;
      const span = height - top - 20;
      const energy = calm ? 0 : Math.min(Math.abs(speed) / 45, 1);
      for (let i = 0; i < N; i++) {
        const part = i / (N - 1);
        const distance = (part - progress) * span;
        const near = Math.exp(-(distance * distance) / (2 * (18 + energy * 46) ** 2));
        const base = margin * (0.12 + 0.2 * (bars[i].value / maxValue));
        const length = base + near * (margin * 0.6) * (0.7 + 0.3 * random[i]);
        put(out, i, width - length / 2, top + part * span, length, 1, 0, REST, LIME, near);
      }
    };

    const poseWave = (out: Float32Array, box: Box, age: number) => {
      const pitch = box.width / N;
      const thickness = Math.max(pitch * 0.58, 0.8);
      for (let i = 0; i < N; i++) {
        const pluck = field.pluck[i];
        const breath = calm ? 1 : 0.78 + 0.22 * Math.sin(age * 2 + i * 0.22);
        const shake = pluck * Math.sin(age * 46 + i) * 0.35;
        const size = (0.1 + 0.8 * Math.sqrt(bars[i].value / maxValue)) * breath + pluck * 0.5 + shake;
        put(out, i, box.left + i * pitch + thickness / 2, box.top + box.height / 2, Math.max(size * box.height * 0.8, 2), thickness, UP, REST, LIME, pluck);
      }
    };

    const poseMessage = (out: Float32Array, box: Box, age: number, now: number) => {
      const pitch = box.width / N;
      const thickness = Math.max(pitch * 0.6, 0.8);
      const text = field.text.slice(-N);
      const since = field.sentAt < 0 ? 99 : (now - field.sentAt) / 1000;
      for (let i = 0; i < N; i++) {
        const code = i < text.length ? text.charCodeAt(i) : 0;
        const goal = code > 32 ? 0.25 + ((code * 37) % 71) / 95 : 0;
        typed[i] = calm ? goal : typed[i] + (goal - typed[i]) * 0.22;
        const ripple = since < 2.4 ? Math.exp(-(((i / N) * 2 - since) ** 2) * 40) : 0;
        const idle = calm ? 0 : 0.03 * (1 + Math.sin(age * 1.6 + i * 0.09));
        const length = Math.max((typed[i] + idle + ripple * 0.9) * box.height * 0.9, 2);
        put(out, i, box.left + i * pitch + thickness / 2, box.top + box.height / 2, length, thickness, UP, REST, LIME, Math.max(clamp(typed[i] * 2), ripple));
      }
    };

    /** Where each shape starts and ends along the scroll, with the ruler in between. */
    const plan = (scroll: number): Stop[] => {
      const flight = height * 0.6;
      const stops: Stop[] = [];
      for (const { name, element } of stages) {
        const rect = element.getBoundingClientRect();
        const box = { left: rect.left, top: rect.top + scroll, width: rect.width, height: rect.height };
        const middle = box.top + box.height / 2;
        const first = stops.length === 0;
        const from = first ? -Infinity : middle - height * 0.74;
        const to = Math.max(middle - height * 0.36, first ? 0 : from);
        if (!first) {
          const before = stops[stops.length - 1];
          let start = before.to + flight;
          let end = from - flight;
          if (end < start) start = end = (before.to + from) / 2;
          stops.push({ name: "ruler", box: null, from: start, to: end });
        }
        stops.push({ name, box, from, to });
      }
      if (stops.length) stops[stops.length - 1].to = Infinity;
      return stops;
    };

    const pose = (out: Float32Array, stop: Stop, at: number, age: number, now: number, progress: number) => {
      if (!stop.box) return poseRuler(out, progress);
      const box = { ...stop.box, top: stop.box.top - at };
      if (stop.name === "hero") poseHero(out, box, age);
      else if (stop.name === "proof") poseProof(out, box);
      else if (stop.name === "wave") poseWave(out, box, age);
      else poseMessage(out, box, age, now);
    };

    const draw = (now: number) => {
      frame = 0;
      const step = last ? Math.min((now - last) / 16.7, 3) : 1;
      last = now;
      if (!born) born = now;
      const age = (now - born) / 1000;
      const scroll = window.scrollY;

      speed += (scroll - previousScroll - speed) * 0.25 * step;
      previousScroll = scroll;
      lead = calm || Math.abs(scroll - lead) > height * 3 ? scroll : lead + (scroll - lead) * Math.min(0.2 * step, 1);
      if (Math.abs(scroll - lead) < 0.3) lead = scroll;
      if (Math.abs(speed) < 0.05) speed = 0;

      const stops = plan(scroll);
      if (!stops.length) return;
      const progress = clamp(scroll / Math.max(document.documentElement.scrollHeight - height, 1));

      let index = 0;
      while (index < stops.length - 1 && lead > stops[index].to) index++;
      let from = stops[index];
      let to = from;
      let t = 0;
      if (lead < from.from && index > 0) {
        to = from;
        from = stops[index - 1];
        t = clamp((lead - from.to) / Math.max(to.from - from.to, 1));
        if (calm) t = t < 0.5 ? 0 : 1;
      }

      // Two layers: while resting on a shape the bars are drawn on one that scrolls with the
      // page, so bars and labels stay together. Otherwise they are on one fixed to the screen.
      const resting = t === 0 && from === to && from.box !== null;
      const context = resting ? onPage : onScreen;
      const scale = page.width / width;
      if (resting) page.style.transform = `translateY(${scroll - PAD}px)`;
      if (resting !== wasResting) {
        const other = resting ? onScreen : onPage;
        other.setTransform(1, 0, 0, 1, 0, 0);
        other.clearRect(0, 0, page.width, page.height);
        wasResting = resting;
      }

      pose(a, from, resting ? scroll : Math.min(scroll, from.to), age, now, progress);
      if (to !== from) pose(b, to, Math.max(scroll, to.from), age, now, progress);

      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, page.width, page.height);
      const playing = field.playhead();
      let plucked = false;

      for (let i = 0; i < N; i++) {
        const o = i * SIZE;
        let x = a[o], y = a[o + 1], length = a[o + 2], thickness = a[o + 3], angle = a[o + 4];
        let red = a[o + 5], green = a[o + 6], blue = a[o + 7];
        let alpha = 1;

        if (to !== from) {
          const late = 0.55 * (0.65 * (i / N) + 0.35 * random[i]);
          const k = smooth(clamp((t - late) / 0.45));
          const arc = Math.sin(k * Math.PI);
          x += (b[o] - x) * k + arc * (random[i] - 0.5) * width * 0.22;
          y += (b[o + 1] - y) * k + arc * (random2[i] - 0.5) * height * 0.38;
          length += (b[o + 2] - length) * k;
          thickness += (b[o + 3] - thickness) * k;
          angle += (b[o + 4] - angle) * k + arc * (random2[i] - 0.5) * 3;
          red += (b[o + 5] - red) * k;
          green += (b[o + 6] - green) * k;
          blue += (b[o + 7] - blue) * k;
          alpha = 1 - arc * 0.35;
        }

        if (playing >= 0) {
          const behind = playing - i;
          if (behind >= 0 && behind < 26) {
            const heat = 1 - behind / 26;
            red += (LIME[0] - red) * heat;
            green += (LIME[1] - green) * heat;
            blue += (LIME[2] - blue) * heat;
          }
        }
        if (field.pluck[i] > 0) {
          field.pluck[i] = field.pluck[i] < 0.01 ? 0 : field.pluck[i] * 0.94 ** step;
          plucked = true;
        }

        y += PAD;
        if (y < -200 || y > height + PAD * 2 + 200) continue;
        const cos = Math.cos(angle) * scale;
        const sin = Math.sin(angle) * scale;
        context.setTransform(cos, sin, -sin, cos, x * scale, y * scale);
        context.globalAlpha = alpha;
        context.fillStyle = `rgb(${red | 0},${green | 0},${blue | 0})`;
        context.fillRect(-length / 2, -thickness / 2, length, thickness);
      }
      context.globalAlpha = 1;

      const shape = to.name;
      const alive =
        !calm &&
        (age < 2.2 || (shape === "hero" && field.morph > 0.02) || shape === "wave" || shape === "message" || from.name === "wave");
      const settling = lead !== scroll || speed !== 0 || playing >= 0 || plucked;
      if (alive || settling) request();
      else last = 0;
    };

    const request = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
    };

    const measure = () => {
      stages = [...document.querySelectorAll<HTMLElement>("[data-stage]")].map((element) => ({
        name: element.dataset.stage as StageName,
        element,
      }));
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = document.documentElement.clientWidth;
      height = window.innerHeight;
      for (const canvas of [page, screen]) {
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height + PAD * 2}px`;
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round((height + PAD * 2) * ratio);
      }
      request();
    };

    field.wake = request;
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", request);
    // The page changes height when projects are filtered or opened.
    const observer = new ResizeObserver(request);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      field.wake = () => {};
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", request);
      observer.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip">
      <canvas ref={pageRef} className="absolute top-0 left-0" />
      <canvas ref={screenRef} className="fixed left-0" style={{ top: -PAD }} />
    </div>
  );
}
