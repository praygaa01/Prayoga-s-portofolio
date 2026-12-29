"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { categories, projects, type Category } from "@/content/projects";
import { Kinetic } from "./kinetic";
import { ProjectCard } from "./project-card";

/** Column spans (out of 12) for each possible number of results, so rows always fill. */
const layouts: Record<number, number[]> = {
  1: [12],
  2: [12, 12],
  3: [12, 7, 5],
  4: [12, 7, 5, 12],
  5: [12, 7, 5, 6, 6],
  6: [12, 7, 5, 12, 6, 6],
  7: [12, 7, 5, 12, 4, 4, 4],
};

const spanClass: Record<number, string> = {
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  12: "lg:col-span-12",
};

const spansFor = (count: number) => layouts[count] ?? [...layouts[7], ...Array<number>(count).fill(6)];

export function Work({ children }: { children?: ReactNode }) {
  const [filter, setFilter] = useState<Category | null>(null);
  const calm = useReducedMotion();
  const shown = filter ? projects.filter((project) => project.categories.includes(filter)) : projects;
  const spans = spansFor(shown.length);
  const used = categories.filter((category) => projects.some((project) => project.categories.includes(category)));
  const options: (Category | null)[] = [null, ...used];

  return (
    <section id="work" className="border-t border-line py-24 lg:py-36">
      <div className="shell">
        <Kinetic className="section-title">Selected work</Kinetic>
        <p className="mt-5 max-w-[58ch] text-lg text-muted">
          Each project starts with a question someone would need answered. Move across a preview to see more of it, or
          open the case study for the full story.
        </p>

        <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2">
          {options.map((option) => {
            const count = option ? projects.filter((p) => p.categories.includes(option)).length : projects.length;
            return (
              <button
                key={option ?? "all"}
                type="button"
                aria-pressed={filter === option}
                onClick={() => setFilter(option)}
                className="min-h-11 rounded-[3px] border border-line px-4 text-[0.95rem] text-muted transition-colors hover:border-muted hover:text-paper aria-pressed:border-lime aria-pressed:text-paper"
              >
                {option ?? "All projects"} <span className="tech ml-1 text-muted">{count}</span>
              </button>
            );
          })}
        </div>
        <p role="status" className="sr-only">
          Showing {shown.length} of {projects.length} projects
        </p>

        <div className="mt-14 grid gap-x-10 gap-y-20 lg:grid-cols-12 lg:gap-y-28">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((project, i) => (
              <motion.div
                key={project.slug}
                layout={calm ? false : "position"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: calm ? 0 : 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                className={spanClass[spans[i]]}
              >
                <ProjectCard project={project} span={spans[i]} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        {children}
      </div>
    </section>
  );
}
