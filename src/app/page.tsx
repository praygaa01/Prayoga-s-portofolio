import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Hero } from "@/components/hero";
import { Music } from "@/components/music";
import { OtherRepos } from "@/components/other-repos";
import { SignalField } from "@/components/signal-field";
import { Skills } from "@/components/skills";
import { Social } from "@/components/social";
import { Work } from "@/components/work";
import { siteConfig } from "@/content/site-config";
import { allLinks } from "@/content/social-links";

export const revalidate = 86400;

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  alternateName: siteConfig.artistName,
  jobTitle: siteConfig.role,
  description: siteConfig.description,
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Atma Jaya Makassar" },
  address: { "@type": "PostalAddress", addressCountry: "ID" },
  sameAs: allLinks.map((link) => link.url),
  ...(siteConfig.url && { url: siteConfig.url, image: `${siteConfig.url}/sayfullah.jpg` }),
};

export default function Home() {
  return (
    <main id="main" className="relative">
      <SignalField />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Hero />
      <About />
      <Work>
        <OtherRepos />
      </Work>
      <Skills />
      <Experience />
      <Music />
      <Social />
      <Contact />
    </main>
  );
}
