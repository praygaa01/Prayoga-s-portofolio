/**
 * Music and video. Every credit and number here was read from the public
 * Spotify and YouTube pages on the date in `checkedOn`. Update both together.
 */
export const artist = {
  name: "r4yo",
  spotifyUrl: "https://open.spotify.com/artist/6ezWVJXw0BKte8GVcRqKmT",
  intro:
    "r4yo is the name I release music under. I write, record and arrange vocals, and most of what I put out is made with other people. In 2025 I performed my own songs live at Motion Ime Fest.",
  checkedOn: "29 December 2026",
  stats: [
    { value: 29544, label: "monthly listeners on Spotify" },
    { value: 251493, label: "Spotify plays of Butterfly" },
    { value: 23720, label: "views of the Butterfly video" },
  ],
};

export type Release = {
  title: string;
  kind: string;
  /** Artists exactly as Spotify credits them, in order. */
  artists: string[];
  released: string;
  /** What r4yo did, only where a public credit says so. */
  contribution: string;
  artwork: string;
  spotifyUrl: string;
  embedUrl: string;
  embedHeight: number;
};

export const releases: Release[] = [
  {
    title: "Butterfly",
    kind: "Single",
    artists: ["r4yo", "wolfy.", "AB Bluu"],
    released: "25 September 2026",
    contribution:
      "Performed and co-written with wolfy. and AB Bluu. I also did the vocal arrangement and worked on the storyboard for the video. Produced by Motta.",
    artwork: "https://image-cdn-ak.spotifycdn.com/image/ab67616d0000b273bfa529733658693651f20328",
    spotifyUrl: "https://open.spotify.com/track/11Z3WHUobYL9xZIadxfk7Y",
    embedUrl: "https://open.spotify.com/embed/track/11Z3WHUobYL9xZIadxfk7Y?theme=0",
    embedHeight: 152,
  },
  {
    title: "love bomb",
    kind: "Single by AB Bluu",
    artists: ["AB Bluu", "r4yo", "Datsir Mkdmpt"],
    released: "13 May 2026",
    contribution: "AB Bluu's release. I'm credited as an artist on the track, together with AB Bluu and Datsir Mkdmpt.",
    artwork: "https://image-cdn-ak.spotifycdn.com/image/ab67616d0000b273da6b1f881e3c0b429ce31b9a",
    spotifyUrl: "https://open.spotify.com/album/08HeJ6PpLr1Z8vJL4ZqFzr",
    embedUrl: "https://open.spotify.com/embed/album/08HeJ6PpLr1Z8vJL4ZqFzr?theme=0",
    embedHeight: 152,
  },
];

export const channel = {
  name: "r4yo",
  handle: "@praygaa_",
  url: "https://youtube.com/@praygaa_",
  about: "Music videos and covers, plus replays of my TikTok live streams.",
};

export type Video = { id: string; title: string; detail: string; kind: string };

export const videos: Video[] = [
  {
    id: "zhOvipiJXQw",
    title: "Butterfly (Official Music Video)",
    detail: "r4yo, wolfy. and AB Bluu. Directed by Aufy.",
    kind: "Music video",
  },
  {
    id: "3SmS1k7aJVg",
    title: "Can You Love Me Tonight?",
    detail: "Cover of the KAIRO song, with AB Bluu.",
    kind: "Cover",
  },
];
