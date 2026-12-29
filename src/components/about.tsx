import { siteConfig } from "@/content/site-config";
import { Kinetic } from "./kinetic";
import { Portrait } from "./portrait";
import { Proof } from "./proof";

const facts = [
  ["Studied", "Information Systems, Universitas Atma Jaya Makassar"],
  ["GPA", "3.59"],
  ["Interned at", "PLN Icon Plus Makassar"],
  ["Interested in", "Data analytics, business intelligence, business analysis and process improvement"],
  ["Languages", "Indonesian (native), English (professional working proficiency)"],
  ["Based in", siteConfig.location],
];

export function About() {
  return (
    <section id="about" className="shell py-24 lg:py-40">
      <div className="grid gap-x-10 gap-y-10 lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr] lg:gap-y-12">
        <Kinetic className="display text-[clamp(2.4rem,6.4vw,6.25rem)] lg:col-span-10">{siteConfig.concept}</Kinetic>
        <div className="max-w-80 lg:col-span-4 lg:row-start-2">
          <Portrait />
        </div>
        <dl className="order-last self-start lg:order-none lg:col-span-4 lg:row-start-3">
          {facts.map(([term, value]) => (
            <div key={term} className="grid grid-cols-[7.5rem_1fr] gap-4 border-t border-line py-3.5">
              <dt className="text-muted">{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="max-w-[62ch] space-y-6 text-lg text-[#c9ccd2] lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-2 lg:text-xl lg:leading-relaxed">
          <p className="text-paper">
            I studied Information Systems in Makassar and did my internship at PLN Icon Plus. My research there started
            with a pile of incident tickets and one question: what should someone decide after reading them?
          </p>
          <p>
            That is still the part I enjoy most. In one project, shopping trips with a voucher looked 2.5 times more
            valuable than trips without one. Once I compared similar households, almost nothing was left of it. I like
            the moment when the first answer stops holding up, and the real one is more useful.
          </p>
          <p>
            I work mostly in SQL, Python and Power BI, and I write for the person who has to act on the result. If the
            data is synthetic, I say so. If a forecast barely beats a guess, that goes in the report too.
          </p>
          <p>
            Away from the dashboards I make music as r4yo. I write, record and arrange vocals, usually with other
            people, so I&apos;m used to sharing rough work, taking notes and finishing something together. It is a
            different kind of listening, but it is still listening.
          </p>
        </div>
      </div>
      <Proof />
    </section>
  );
}
