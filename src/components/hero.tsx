"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { ArrowDown, Download, Play, Square } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { bars, peakIndex, signal } from "@/lib/signal";
import { playSignal, type Playback } from "@/lib/sonify";
import { barAt, readField, updateField } from "@/lib/field";
import { Kinetic } from "./kinetic";

export function Hero() {
  const calm = useReducedMotion();
  const playback = useRef<Playback | null>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [wave, setWave] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState<number | null>(null);
  const [played, setPlayed] = useState<number | null>(null);

  const show = (next: boolean) => {
    setWave(next);
    animate(readField().morph, next ? 1 : 0, {
      duration: calm ? 0 : 0.9,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (morph) => updateField({ morph }),
    });
  };

  const toggleSound = () => {
    if (playback.current) return playback.current.stop();
    show(true);
    playback.current = playSignal(() => {
      playback.current = null;
      setPlaying(false);
      updateField({ playhead: () => -1 });
    });
    updateField({ playhead: () => playback.current?.index() ?? -1 });
    setPlaying(true);
  };

  const point = (index: number | null) => {
    setHover(index);
    updateField({ hover: index ?? -1 });
  };

  useEffect(
    () => () => {
      playback.current?.stop();
      updateField({ morph: 0, hover: -1 });
    },
    [],
  );

  // The text follows the sound a few times a second, slow enough to read.
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const index = playback.current?.index() ?? -1;
      setPlayed(index >= 0 && index < bars.length ? index : null);
    }, 250);
    return () => {
      clearInterval(timer);
      setPlayed(null);
    };
  }, [playing]);

  const bar = bars[hover ?? played ?? peakIndex];

  return (
    <section
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden pt-20"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !glow.current) return;
        const box = event.currentTarget.getBoundingClientRect();
        glow.current.style.transform = `translate(${event.clientX - box.left}px, ${event.clientY - box.top}px)`;
        glow.current.style.opacity = "1";
      }}
      onPointerLeave={() => {
        if (glow.current) glow.current.style.opacity = "0";
      }}
    >
      <div
        ref={glow}
        aria-hidden="true"
        className="pointer-events-none absolute -top-72 -left-72 size-[36rem] rounded-full bg-[radial-gradient(closest-side,rgba(197,236,79,0.07),transparent)] opacity-0 transition-opacity duration-500 motion-reduce:hidden"
      />

      <div className="shell relative grid flex-1 content-center gap-x-10 gap-y-7 py-8 lg:grid-cols-12 lg:py-6">
        <Kinetic as="h1" effect="press" className="display text-[clamp(2.9rem,8.1vw,8.5rem)] lg:col-span-12">
          {siteConfig.headline}
        </Kinetic>
        <div className="lg:col-span-6">
          <p className="text-xl font-[560] sm:text-2xl">{siteConfig.name}</p>
          <p className="mt-1 max-w-[36ch] text-lg text-muted sm:text-xl">
            {siteConfig.roleLine} in {siteConfig.location}. Also a recording artist, as {siteConfig.artistName}.
          </p>
          {siteConfig.availability && <p className="mt-2 text-lime">{siteConfig.availability}</p>}
        </div>
        <div className="lg:col-span-6">
          <p className="max-w-[54ch] text-muted">{siteConfig.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3">
            <a href="#work" className="btn bg-lime text-ink hover:bg-paper">
              Explore my work <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn border border-line hover:border-paper">
              Get in touch
            </a>
            {siteConfig.cv && (
              <a href={siteConfig.cv} download className="btn border border-line hover:border-paper">
                Download CV <Download className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      <figure className="relative">
        <div className="shell flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-4">
          <p className="tech text-muted">
            <span className="text-paper">
              {bar.food}, {bar.province}
            </span>
            <br />
            moves {bar.value.toFixed(1)}% in a typical week
          </p>
          <div className="flex items-center gap-2">
            <div role="group" aria-label="How to draw the data" className="flex rounded-[3px] border border-line p-1">
              {[
                { label: "Bars", value: false },
                { label: "Waveform", value: true },
              ].map((option) => (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={wave === option.value}
                  onClick={() => show(option.value)}
                  className="min-h-9 rounded-[2px] px-3 text-sm text-muted transition-colors hover:text-paper aria-pressed:bg-line aria-pressed:text-paper"
                >
                  {option.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleSound}
              className="flex min-h-11 items-center gap-2 rounded-[3px] border border-line px-4 text-sm transition-colors hover:border-lime hover:text-lime"
            >
              {playing ? <Square className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
              {playing ? "Stop" : "Hear the data"}
            </button>
          </div>
        </div>
        <div
          data-stage="hero"
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect();
            point(barAt((event.clientX - box.left) / box.width));
          }}
          onPointerLeave={() => point(null)}
          className="h-[23svh] min-h-36 w-full cursor-crosshair touch-pan-y"
        />
        <div aria-hidden="true" className="hidden border-t border-line lg:block">
          <div className="grid grid-cols-10 gap-[14px]">
            {signal.commodities.map((food) => (
              <span key={food.local} className="tech truncate pt-2 pl-1 text-muted">
                {food.name.replace(" chilli", food.local === "Cabai Rawit" ? "" : " chilli")}
              </span>
            ))}
          </div>
        </div>
        <figcaption className="shell border-t border-line pt-3 pb-5 text-sm text-muted lg:border-0">
          340 real values from{" "}
          <Link href="/work/indonesia-food-price-intelligence" className="link text-paper">
            my food price project
          </Link>
          : how much 10 staple foods move in 34 Indonesian provinces, from rice to chilli.
          <span className="sr-only">
            {" "}
            Typical weekly movement:{" "}
            {signal.commodities.map((food) => `${food.name} ${food.median}%`).join(", ")}.
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
