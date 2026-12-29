import type { BrandName } from "@/components/brand-icon";

export type SocialLink = {
  platform: string;
  icon: BrandName;
  handle: string;
  /** null = not confirmed yet. The link is hidden on the site until you add it. */
  url: string | null;
  note: string;
};

export type SocialGroup = { title: string; links: SocialLink[] };

export const socialGroups: SocialGroup[] = [
  {
    title: "Professional",
    links: [
      {
        platform: "LinkedIn",
        icon: "linkedin",
        handle: "Sayfullah Baruna Prayoga",
        url: "https://www.linkedin.com/in/sayfullah-baruna-prayoga-9a23012a8",
        note: "Background and contact",
      },
      {
        platform: "GitHub",
        icon: "github",
        handle: "praygaa01",
        url: "https://github.com/praygaa01",
        note: "Code, data and dashboards",
      },
    ],
  },
  {
    title: "Music",
    links: [
      {
        platform: "Spotify",
        icon: "spotify",
        handle: "r4yo",
        url: "https://open.spotify.com/artist/6ezWVJXw0BKte8GVcRqKmT",
        note: "Releases and artist profile",
      },
    ],
  },
  {
    title: "Content and personal",
    links: [
      {
        platform: "YouTube",
        icon: "youtube",
        handle: "@praygaa_",
        url: "https://youtube.com/@praygaa_",
        note: "Music videos, covers and stream replays",
      },
      {
        platform: "Instagram",
        icon: "instagram",
        handle: "@urfavr4yo",
        url: "https://www.instagram.com/urfavr4yo/",
        note: "Photos and updates",
      },
      {
        platform: "TikTok",
        icon: "tiktok",
        handle: "@urfavr4yo",
        url: "https://www.tiktok.com/@urfavr4yo",
        note: "Short videos and live streams",
      },
    ],
  },
];

export const allLinks = socialGroups.flatMap((group) => group.links).filter((link) => link.url !== null) as (SocialLink & {
  url: string;
})[];

export function linkFor(platform: string) {
  return allLinks.find((link) => link.platform === platform)?.url ?? null;
}
