import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";
import { BarReveal } from "@/components/bar-reveal";
import { Gallery } from "@/components/gallery";
import { Kinetic } from "@/components/kinetic";
import { getProject, projects, toolsOf } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 86400;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const cover = project.shots[0];
  return {
    title: project.title,
    description: `${project.takeaway} ${project.description}`,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.takeaway,
      url: `/work/${project.slug}`,
      images: [{ url: cover.src, width: cover.width, height: cover.height, alt: cover.alt }],
    },
    twitter: { card: "summary_large_image", title: project.title, description: project.takeaway, images: [cover.src] },
  };
}

function List({ items, large = false }: { items: string[]; large?: boolean }) {
  return (
    <ul className={large ? "text-xl leading-snug lg:text-2xl lg:leading-snug" : "text-lg"}>
      {items.map((item) => (
        <li key={item} className="max-w-[58ch] border-t border-line py-4 last:border-b">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const cover = project.shots[0];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const text = "max-w-[62ch] text-lg text-[#c9ccd2] lg:text-xl lg:leading-relaxed";

  const all: [string, string, ReactNode][] = [
    ["overview", "Overview", <p key="o" className={text}>{project.description} {project.takeaway}</p>],
    ["problem", "Business problem", <p key="p" className={text}>{project.problem}</p>],
    ["objectives", "Objectives", <List key="ob" items={project.objectives} />],
    [
      "dataset",
      "Dataset",
      <div key="d" className={text}>
        <p className="text-paper">{project.dataset.name}</p>
        <p className="mt-2">{project.dataset.detail}</p>
        <p className="mt-4 inline-block border border-line px-3 py-1 text-base text-paper">{project.dataset.kind}</p>
      </div>,
    ],
    ["preparation", "Data preparation", project.preparation && <List key="pr" items={project.preparation} />],
    ["method", "Method", <List key="m" items={project.method} />],
    [
      "visualization",
      "Visualization",
      <div key="v">
        <p className={text}>{project.visualization}</p>
        {project.shots.length > 1 && (
          <BarReveal seed={2}>
            <Gallery shots={project.shots.slice(1)} />
          </BarReveal>
        )}
      </div>,
    ],
    ["findings", "Key findings", project.findings && <List key="f" items={project.findings} large />],
    ["recommendations", "Recommendations", project.recommendations && <List key="r" items={project.recommendations} />],
    ["limitations", "Limits", <List key="l" items={project.limitations} />],
    [
      "tools",
      "Tools used",
      <dl key="t" className="border-b border-line text-lg">
        {toolsOf(project).map((tool) => (
          <div key={tool} className="grid gap-x-6 border-t border-line py-3.5 sm:grid-cols-[11rem_1fr]">
            <dt className="font-[560]">{tool}</dt>
            <dd className="text-muted">{project.skills[tool]}</dd>
          </div>
        ))}
      </dl>,
    ],
    ["deliverables", "Deliverables", <List key="de" items={project.deliverables} />],
    [
      "repository",
      "Repository",
      <div key="re" className="flex flex-wrap gap-3">
        <a href={project.repo} target="_blank" rel="noreferrer" className="btn bg-lime text-ink hover:bg-paper">
          View the code on GitHub
        </a>
        {project.demo && (
          <a href={project.demo} target="_blank" rel="noreferrer" className="btn border border-line hover:border-paper">
            Open the live dashboard
          </a>
        )}
      </div>,
    ],
  ];
  const sections = all.filter(([, , content]) => content);

  return (
    <main id="main" className="pt-28 lg:pt-36">
      <article>
        <header className="shell">
          <Link href="/#work" className="link text-muted">
            All projects
          </Link>
          <Kinetic as="h1" effect="press" className="display mt-8 max-w-[14ch] text-[clamp(2.5rem,8.4vw,8rem)]">
            {project.title}
          </Kinetic>
          <div className="mt-10 grid gap-x-10 gap-y-8 lg:grid-cols-12">
            <p className="max-w-[34ch] text-2xl leading-snug lg:col-span-7 lg:text-3xl lg:leading-snug">{project.takeaway}</p>
            <dl className="lg:col-span-5">
              {[
                ["Field", project.categories.join(", ")],
                ["Data", project.dataset.kind],
                ["Status", project.status],
              ].map(([term, value]) => (
                <div key={term} className="grid grid-cols-[5rem_1fr] gap-4 border-t border-line py-3">
                  <dt className="text-muted">{term}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ViewTransition name={`shot-${project.slug}`}>
            <div className="mt-14 bg-white">
              <Image
                src={cover.src}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                preload
                sizes="(min-width: 100rem) 92rem, 92vw"
                className="h-auto w-full"
              />
            </div>
          </ViewTransition>
        </header>

        <div className="shell grid gap-x-10 py-20 lg:grid-cols-12 lg:py-32">
          <nav aria-label="Case study sections" className="hidden lg:col-span-3 lg:block">
            <ul className="sticky top-28">
              {sections.map(([id, title]) => (
                <li key={id}>
                  <a href={`#${id}`} className="block py-1.5 text-muted transition-colors hover:text-lime">
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-20 lg:col-span-9 lg:space-y-28">
            {sections.map(([id, title, content]) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`}>
                <h2 id={`${id}-title`} className="mb-6 text-3xl font-[560] tracking-tight lg:text-4xl">
                  {title}
                </h2>
                {content}
              </section>
            ))}
          </div>
        </div>
      </article>

      <Link href={`/work/${next.slug}`} className="group block border-t border-line bg-surface">
        <span className="shell block py-16 lg:py-24">
          <span className="text-muted">Next project</span>
          <span className="display mt-3 block text-[clamp(2.25rem,6vw,5.5rem)] transition-colors group-hover:text-lime">
            {next.title}
          </span>
        </span>
      </Link>
    </main>
  );
}
