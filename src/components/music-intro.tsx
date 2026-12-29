"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { artist } from "@/content/music";
import { barAt, pluckBar } from "@/lib/field";
import { openStrings, type Strings } from "@/lib/sonify";

/** The bars arrive as a waveform that can be strummed with the pointer or a finger. */
export function MusicIntro() {
  const strings = useRef<Strings | null>(null);
  const previous = useRef(-1);
  const [sound, setSound] = useState(false);

  useEffect(() => () => strings.current?.close(), []);

  const toggle = () => {
    if (strings.current) {
      strings.current.close();
      strings.current = null;
    } else strings.current = openStrings();
    setSound(strings.current !== null);
  };

  const strum = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const index = barAt((event.clientX - box.left) / box.width);
    if (index === previous.current) return;
    previous.current = index;
    pluckBar(index);
    strings.current?.pluck(index);
  };

  return (
    <div>
      <div
        data-stage="wave"
        onPointerMove={strum}
        onPointerDown={strum}
        onPointerLeave={() => {
          previous.current = -1;
        }}
        className="relative h-[52svh] min-h-80 w-full cursor-crosshair touch-pan-y"
      >
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid place-items-center text-[clamp(7rem,31vw,32rem)] leading-none font-[820] tracking-[-0.06em] text-paper mix-blend-difference select-none [font-stretch:125%]"
        >
          {artist.name}
        </p>
      </div>
      <div className="shell mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          aria-pressed={sound}
          onClick={toggle}
          className="flex min-h-11 items-center gap-2 rounded-[3px] border border-line bg-ink px-4 text-sm transition-colors hover:border-lime hover:text-lime aria-pressed:border-lime aria-pressed:text-lime"
        >
          {sound ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
          {sound ? "Sound is on" : "Turn on sound"}
        </button>
        <p className="text-muted">Move across the wave to play my price data like strings.</p>
      </div>
    </div>
  );
}
