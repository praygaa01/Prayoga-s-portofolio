import { certificates, timeline } from "@/content/experience";
import { Kinetic } from "./kinetic";

export function Experience() {
  return (
    <section id="experience" className="shell py-24 lg:py-36">
      <Kinetic className="section-title">Experience and education</Kinetic>
      <ol className="mt-14">
        {timeline.map((entry) => (
          <li key={entry.title} className="relative grid gap-x-10 gap-y-3 py-8 lg:grid-cols-12 lg:py-10">
            <span aria-hidden="true" className="draw absolute inset-x-0 top-0 h-px bg-line" />
            <p className="text-muted lg:col-span-3">
              {entry.type}
              {entry.period && <span className="block">{entry.period}</span>}
            </p>
            <div className="lg:col-span-4">
              <h3 className="text-2xl leading-tight font-[560] tracking-tight">{entry.organisation}</h3>
              <p className="mt-1 text-lg text-muted">{entry.title}</p>
            </div>
            <div className="max-w-[58ch] lg:col-span-5">
              <p className="text-lg">{entry.summary}</p>
              {entry.work && (
                <div className="mt-4">
                  <p lang="id">“{entry.work.title}”</p>
                  {entry.work.translation && <p className="mt-2 text-muted">In English: {entry.work.translation}</p>}
                </div>
              )}
              {entry.details.length > 0 && (
                <ul className="mt-3 text-muted">
                  {entry.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-3xl font-[560] tracking-tight lg:mt-24 lg:text-4xl">Certificates</h3>
      <div className="mt-8 grid gap-x-10 gap-y-12 lg:grid-cols-2">
        {certificates.map((group) => (
          <div key={group.title}>
            <h4 className="mb-3 text-muted">{group.title}</h4>
            <ul className="border-b border-line">
              {group.items.map((item) => (
                <li key={item.name} className="grid grid-cols-[1fr_auto] gap-x-6 border-t border-line py-3.5">
                  <span className="leading-snug">
                    {item.name}
                    <span className="block text-muted">{item.issuer}</span>
                  </span>
                  <span className="tech pt-0.5 text-muted">{item.date}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
