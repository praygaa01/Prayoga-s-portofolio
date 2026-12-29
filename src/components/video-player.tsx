"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { Video } from "@/content/music";
import { RemoteArt } from "./remote-art";

/** Loads YouTube only after a click, which keeps the page fast and avoids early tracking. */
export function VideoPlayer({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure>
      <div className="relative aspect-video overflow-hidden bg-line">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${video.title}`}
            className="group absolute inset-0 block size-full text-left"
          >
            <RemoteArt
              src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
              alt=""
              title={video.title}
              width={1280}
              height={720}
              className="size-full! object-cover"
            />
            <span className="absolute right-4 bottom-4 grid size-14 place-items-center rounded-full bg-lime text-ink transition-transform duration-300 group-hover:scale-110">
              <Play className="size-5 fill-current" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span>
          <span className="block text-xl font-[560] tracking-tight">{video.title}</span>
          <span className="text-muted">{video.detail}</span>
        </span>
        <a
          href={`https://www.youtube.com/watch?v=${video.id}`}
          target="_blank"
          rel="noreferrer"
          className="link text-muted"
        >
          Watch on YouTube<span className="sr-only">: {video.title}</span>
        </a>
      </figcaption>
    </figure>
  );
}
