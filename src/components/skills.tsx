"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { currentlyLearning, evidenceFor, levelFor, professionalSkills, skillGroups } from "@/content/skills";
import { Kinetic } from "./kinetic";

export function Skills() {
  const [selected, setSelected] = useState("Python");
  const calm = useReducedMotion();
  const evidence = evidenceFor(selected);

  const detail = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={selected}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: calm ? 0 : 0.18 }}
      >
        <h3 className="text-3xl font-[560] tracking-tight lg:text-4xl">{selected}</h3>
        <p className="mt-2 text-muted">
          <span className="text-lime">{levelFor(selected)}</span>, used in {evidence.length}{" "}
          {evidence.length === 1 ? "project" : "projects"} here
        </p>
        <ul className="mt-6">
          {evidence.map(({ project, note }) => (
            <li key={project.slug} className="border-t border-line">
              <Link href={`/work/${project.slug}`} className="group block py-3.5">
                <span className="font-[560] transition-colors group-hover:text-lime">{project.title}</span>
                <span className="block text-muted">{note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </AnimatePresence>
  );

  return (
    <section id="skills" className="border-t border-line py-24 lg:py-36">
      <div className="shell grid gap-x-10 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Kinetic className="section-title">Skills, with evidence</Kinetic>
          <p className="mt-5 max-w-[58ch] text-lg text-muted">
            Pick a skill to see where I used it. Two or more projects count as experienced, one as familiar.
          </p>

          <div className="mt-10">
            {skillGroups.map((group) => (
              <div key={group.title} className="grid gap-x-6 gap-y-2 border-t border-line py-5 sm:grid-cols-[11rem_1fr]">
                <h3 className="pt-2 text-muted">{group.title}</h3>
                <ul className="flex flex-wrap gap-x-1.5 gap-y-1.5">
                  {group.skills.map((skill) => {
                    const solid = levelFor(skill) === "Experienced with";
                    return (
                      <li key={skill}>
                        <button
                          type="button"
                          aria-pressed={selected === skill}
                          onClick={() => setSelected(skill)}
                          className="flex min-h-11 items-center gap-2.5 rounded-[3px] px-3 text-lg transition-colors hover:bg-line aria-pressed:bg-lime aria-pressed:text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className={`size-2 border border-current ${solid ? "bg-current" : ""}`}
                          />
                          {skill}
                          <span className="sr-only">, {levelFor(skill)}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {group.skills.includes(selected) && (
                  <div className="mt-4 mb-2 border-l-2 border-lime pl-5 sm:col-start-2 lg:hidden">{detail}</div>
                )}
              </div>
            ))}
            {currentlyLearning.length > 0 && (
              <div className="grid gap-x-6 gap-y-2 border-t border-line py-5 sm:grid-cols-[11rem_1fr]">
                <h3 className="text-muted">Currently learning</h3>
                <p className="text-lg">{currentlyLearning.join(", ")}</p>
              </div>
            )}
            <div className="grid gap-x-6 gap-y-2 border-y border-line py-5 sm:grid-cols-[11rem_1fr]">
              <h3 className="text-muted">How I work</h3>
              <p className="text-lg">{professionalSkills.join(", ")}</p>
            </div>
            <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 border border-current bg-current" /> Experienced with
              </span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 border border-current" /> Familiar with
              </span>
            </p>
          </div>
        </div>

        <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-28 min-h-[22rem]">{detail}</div>
        </div>
      </div>
    </section>
  );
}
