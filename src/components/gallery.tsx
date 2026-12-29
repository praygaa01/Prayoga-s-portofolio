"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Shot } from "@/content/projects";

/** Screenshots that open full size, because dashboards need to be readable. */
export function Gallery({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const shot = index === null ? null : shots[index];
  const step = (by: number) => setIndex((current) => ((current ?? 0) + by + shots.length) % shots.length);

  return (
    <>
      <div className={`mt-10 grid gap-x-6 gap-y-10 ${shots.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {shots.map((item, i) => (
          <figure key={item.src} className={i === 0 && shots.length % 2 === 1 ? "sm:col-span-2" : ""}>
            <button
              type="button"
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              aria-label={`Enlarge: ${item.caption}`}
              className="block w-full cursor-zoom-in bg-white outline-offset-4 transition-opacity hover:opacity-85"
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(min-width: 64rem) 60vw, 92vw"
                className="h-auto w-full"
              />
            </button>
            <figcaption className="mt-3 text-muted">{item.caption}</figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialog}
        aria-label="Screenshot"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink text-paper backdrop:bg-ink"
      >
        {shot && (
          <div className="flex h-full flex-col">
            <div className="flex min-h-16 items-center justify-between gap-4 px-5">
              <p>{shot.caption}</p>
              <div className="flex">
                {shots.length > 1 && (
                  <>
                    <button type="button" aria-label="Previous screenshot" onClick={() => step(-1)} className="grid size-12 place-items-center hover:text-lime">
                      <ChevronLeft aria-hidden="true" />
                    </button>
                    <button type="button" aria-label="Next screenshot" onClick={() => step(1)} className="grid size-12 place-items-center hover:text-lime">
                      <ChevronRight aria-hidden="true" />
                    </button>
                  </>
                )}
                <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className="grid size-12 place-items-center hover:text-lime">
                  <X aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="relative min-h-0 flex-1">
              <Image key={shot.src} src={shot.src} alt={shot.alt} fill sizes="100vw" quality={88} className="object-contain p-3" />
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
