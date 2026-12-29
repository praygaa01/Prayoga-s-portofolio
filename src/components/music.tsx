import { BrandIcon } from "./brand-icon";
import { Counter } from "./counter";
import { BarReveal } from "./bar-reveal";
import { Kinetic } from "./kinetic";
import { MusicIntro } from "./music-intro";
import { RemoteArt } from "./remote-art";
import { VideoPlayer } from "./video-player";
import { artist, channel, releases, videos, type Release } from "@/content/music";

function ReleaseBlock({ release, lead }: { release: Release; lead: boolean }) {
  return (
    <article className="relative grid items-end gap-x-10 gap-y-8 lg:grid-cols-12">
      <div className={`${lead ? "lg:col-span-6" : "max-w-sm lg:col-span-4 lg:col-start-2"}`}>
        <BarReveal seed={lead ? 1 : 3}>
          <RemoteArt
            src={release.artwork}
            alt={`Cover artwork for ${release.title}`}
            title={release.title}
            width={640}
            height={640}
          />
        </BarReveal>
      </div>
      <div className={lead ? "lg:col-span-6" : "lg:col-span-6"}>
        <p className="text-muted">
          {release.kind}, {release.released}
        </p>
        <Kinetic
          as="h3"
          className={`display mt-2 ${lead ? "text-[clamp(3.25rem,8.2vw,8rem)]" : "text-[clamp(2.75rem,5.5vw,5rem)]"}`}
        >
          {release.title}
        </Kinetic>
        <p className="mt-4 text-xl">{release.artists.join(", ")}</p>
        <p className="mt-3 max-w-[52ch] text-muted">{release.contribution}</p>
        <iframe
          src={release.embedUrl}
          title={`Spotify player: ${release.title} by ${release.artists.join(", ")}`}
          height={release.embedHeight}
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="mt-7 w-full max-w-2xl rounded-xl bg-surface"
        />
        <a href={release.spotifyUrl} target="_blank" rel="noreferrer" className="link mt-4 inline-block">
          Listen to {release.title} on Spotify
        </a>
      </div>
    </article>
  );
}

export function Music() {
  return (
    <section id="music" className="overflow-hidden border-t border-line pt-24 lg:pt-36">
      <div className="shell grid gap-x-10 gap-y-6 pb-16 lg:grid-cols-12">
        <Kinetic className="display text-[clamp(2.5rem,8vw,7.5rem)] lg:col-span-12">Beyond Analytics.</Kinetic>
        <p className="text-2xl lg:col-span-5">There&apos;s more to what I do than numbers.</p>
        <p className="max-w-[52ch] text-lg text-muted lg:col-span-6 lg:col-start-7">{artist.intro}</p>
      </div>

      <MusicIntro />

      <div className="shell">
        <dl className="mt-16 grid gap-x-10 gap-y-8 sm:grid-cols-3">
          {artist.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end border-t border-line pt-4">
              <dt className="text-muted">{stat.label}</dt>
              <dd className="text-4xl font-[560] tracking-tight lg:text-5xl">
                <Counter value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-muted">Public numbers from Spotify and YouTube, read on {artist.checkedOn}.</p>

        <div className="mt-24 space-y-28 lg:mt-32 lg:space-y-40">
          {releases.map((release, i) => (
            <ReleaseBlock key={release.title} release={release} lead={i === 0} />
          ))}
        </div>

        <a
          href={artist.spotifyUrl}
          target="_blank"
          rel="noreferrer"
          className="btn mt-20 bg-lime text-ink hover:bg-paper"
        >
          <BrandIcon name="spotify" /> Explore r4yo on Spotify
        </a>

        <div id="videos" className="mt-28 border-t border-line pt-16 pb-24 lg:mt-40 lg:pt-20 lg:pb-36">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Kinetic as="h3" className="section-title">
                On YouTube
              </Kinetic>
              <p className="mt-4 text-lg text-muted">{channel.about}</p>
            </div>
            <a
              href={channel.url}
              target="_blank"
              rel="noreferrer"
              className="btn border border-line hover:border-paper"
            >
              <BrandIcon name="youtube" /> {channel.handle}
            </a>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-14 lg:grid-cols-12 lg:items-end">
            {videos.map((video, i) => (
              <div key={video.id} className={i % 2 === 0 ? "lg:col-span-7" : "lg:col-span-5"}>
                <BarReveal seed={i + 4}>
                  <VideoPlayer video={video} />
                </BarReveal>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
