"use client";

import Image from "next/image";
import { useState } from "react";

/** Artwork from Spotify or YouTube. If it cannot load, the title takes its place. */
export function RemoteArt({
  src,
  alt,
  title,
  width,
  height,
  className = "",
}: {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span
        role="img"
        aria-label={alt}
        className={`display flex items-end bg-line p-5 text-3xl text-paper ${className}`}
        style={{ aspectRatio: `${width} / ${height}` }}
      >
        {title}
      </span>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      unoptimized
      onError={() => setFailed(true)}
      className={`h-auto w-full ${className}`}
    />
  );
}
