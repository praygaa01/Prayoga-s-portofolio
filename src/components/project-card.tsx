"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useState, ViewTransition, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { BarReveal } from "./bar-reveal";
import { toolsOf, type Project } from "@/content/projects";

/** Moving the mouse across the preview flips through the project's real screenshots. */
function Preview({ project, sizes, priority }: { project: Project; sizes: string; priority: boolean }) {
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState<number[]>([]);
  // The first picture stays until the next one has really arrived.
  const visible = index === 0 || ready.includes(index) ? index : 0;
  const shots = active ? project.shots : project.shots.slice(0, 1);

  const scrub = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || project.shots.length < 2) return;
    const box = event.currentTarget.getBoundingClientRect();
    const part = Math.min(Math.max((event.clientX - box.left) / box.width, 0), 0.999);
    setActive(true);
    setIndex(Math.floor(part * project.shots.length));
  };

  return (
    <div
      className="relative aspect-video overflow-hidden bg-white"
      onPointerMove={scrub}
      onPointerLeave={() => setIndex(0)}
    >
      {shots.map((shot, i) => {
        const wide = shot.width / shot.height > 1.7;
        return (
          <Image
            key={shot.src}
            src={shot.src}
            alt={i === 0 ? shot.alt : ""}
            fill
            sizes={sizes}
            preload={priority && i === 0}
            loading={i > 0 ? "eager" : undefined}
            onLoad={() => setReady((done) => (done.includes(i) ? done : [...done, i]))}
            className={`${wide ? "object-contain" : "object-cover object-top"} ${i === visible ? "" : "invisible"}`}
          />
        );
      })}
      {project.shots.length > 1 && (
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1 gap-px bg-ink/80 lg:flex">
          {project.shots.map((shot, i) => (
            <span key={shot.src} className={`flex-1 ${i === index ? "bg-lime" : "bg-line"}`} />
          ))}
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ project, span, priority = false }: { project: Project; span: number; priority?: boolean }) {
  const [open, setOpen] = useState(false);
  const calm = useReducedMotion();
  const panel = useId();
  const wide = span === 12;
  const href = `/work/${project.slug}`;

  const quick: [string, string | undefined][] = [
    ["Problem", project.problem],
    ["Objective", project.objectives[0]],
    ["Dataset", `${project.dataset.name}. ${project.dataset.detail}`],
    ["Method", project.method[0]],
    ["Key finding", project.findings?.[0]],
    ["Recommendation", project.recommendations?.[0]],
  ];

  return (
    <article className={wide ? "grid gap-x-10 gap-y-5 lg:grid-cols-12" : ""}>
      <Link href={href} tabIndex={-1} aria-hidden="true" className={`block ${wide ? "lg:col-span-8" : "mb-5"}`}>
        <ViewTransition name={`shot-${project.slug}`}>
          <BarReveal seed={project.title.length % 4}>
            <Preview
              project={project}
              priority={priority}
              sizes={wide ? "(min-width: 64rem) 64vw, 92vw" : span >= 6 ? "(min-width: 64rem) 55vw, 92vw" : "(min-width: 64rem) 30vw, 92vw"}
            />
          </BarReveal>
        </ViewTransition>
      </Link>

      <div className={wide ? "lg:col-span-4" : ""}>
        <p className="text-sm text-muted">
          {project.label}, {project.dataset.kind.toLowerCase()}
        </p>
        <h3 className={`mt-2 font-[560] tracking-tight ${wide ? "text-3xl leading-[1.08] xl:text-4xl" : "text-2xl leading-tight"}`}>
          <Link href={href} className="transition-colors hover:text-lime">
            {project.title}
          </Link>
        </h3>
        <p className={`mt-3 max-w-[48ch] ${wide ? "text-xl leading-snug" : "text-lg leading-snug"}`}>{project.takeaway}</p>
        <p className="mt-3 max-w-[54ch] text-muted">{project.description}</p>
        <p className="tech mt-4 text-muted">{toolsOf(project).join(", ")}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href={href} className="link font-[560]">
            Read the case study<span className="sr-only">: {project.title}</span>
          </Link>
          <a href={project.repo} target="_blank" rel="noreferrer" className="link text-muted">
            GitHub<span className="sr-only"> repository for {project.title}</span>
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="link text-muted">
              Live demo<span className="sr-only"> of {project.title}</span>
            </a>
          )}
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panel}
            onClick={() => setOpen(!open)}
            className="flex min-h-11 items-center gap-1.5 text-muted transition-colors hover:text-paper"
          >
            <Plus aria-hidden="true" className={`size-4 transition-transform duration-300 ${open ? "rotate-45" : ""}`} />
            Quick read<span className="sr-only">: {project.title}</span>
          </button>
        </div>

        <div id={panel}>
          <AnimatePresence initial={false}>
            {open && (
              <motion.dl
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: calm ? 0 : 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                className="overflow-hidden"
              >
                {quick.map(
                  ([term, text]) =>
                    text && (
                      <div key={term} className="mt-3 border-t border-line pt-3">
                        <dt className="text-sm text-muted">{term}</dt>
                        <dd className="mt-0.5 max-w-[60ch] text-base">{text}</dd>
                      </div>
                    ),
                )}
              </motion.dl>
            )}
          </AnimatePresence>
        </div>
      </div>
    </article>
  );
}
