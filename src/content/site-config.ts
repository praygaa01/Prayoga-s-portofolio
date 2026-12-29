/**
 * Site-wide settings. Edit this file to change names, headline copy or the CV link.
 * Anything set to null is simply not shown on the site.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteConfig = {
  name: "Sayfullah Baruna Prayoga",
  artistName: "r4yo",
  role: "Data Analyst and Business Analyst",
  roleLine: "Data analyst, business analyst and Information Systems graduate",
  location: "Indonesia",
  headline: "Somewhere between logic and creativity.",
  intro:
    "I'm an Information Systems graduate interested in data analytics, business intelligence, and solving real-world problems through technology and creative thinking.",
  concept: "An analytical mind with a creative identity.",
  closing: "Built with curiosity, driven by ideas.",
  description:
    "Portfolio of Sayfullah Baruna Prayoga, a data and business analyst from Indonesia who also makes music as r4yo. Case studies in Power BI, SQL and Python.",

  /** Known once the site has a domain. Used for canonical links, sitemap and share images. */
  url: process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : null),

  /** The file in public/. Set to null to hide the button. */
  cv: "/Sayfullah-Baruna-Prayoga-CV.pdf" as string | null,

  /** Shown publicly in the contact section. Set to null to hide it. */
  email: "barunaprayoga2003@gmail.com" as string | null,

  /** From the CV. Set to null once you have found a job. */
  availability: "Open to entry-level data analyst roles" as string | null,
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "music", label: "Music" },
  { id: "contact", label: "Contact" },
] as const;
