import { projects, type Project } from "./projects";

export type Level = "Experienced with" | "Familiar with" | "Currently learning";

/**
 * Skill names must match the keys used in each project's `skills` in projects.ts.
 * The level is worked out from the projects, so it stays honest as you add work:
 * two or more projects = Experienced with, one = Familiar with.
 */
const groups: { title: string; skills: string[] }[] = [
  {
    title: "Data analytics",
    skills: ["Data cleaning", "Exploratory data analysis", "Statistical analysis", "Data interpretation"],
  },
  {
    title: "Business intelligence",
    skills: ["Power BI", "DAX", "Dashboard development", "Business reporting", "Data visualization"],
  },
  { title: "Programming", skills: ["Python", "SQL"] },
  {
    title: "Python libraries",
    skills: ["pandas", "Matplotlib", "seaborn", "Plotly", "Streamlit", "scikit-learn", "statsmodels"],
  },
  { title: "Tools", skills: ["Microsoft Excel", "Git and GitHub", "PostgreSQL", "DuckDB", "React"] },
];

/** TODO(Sayfullah): add what you are studying now, for example ["dbt"]. Hidden while empty. */
export const currentlyLearning: string[] = [];

export const professionalSkills = [
  "Analytical thinking",
  "Problem solving",
  "Communication",
  "Team collaboration",
  "Project coordination",
  "Adaptability",
];

export type SkillEvidence = { project: Pick<Project, "slug" | "title">; note: string };

export function evidenceFor(skill: string): SkillEvidence[] {
  return projects
    .filter((project) => project.skills[skill])
    .map((project) => ({ project: { slug: project.slug, title: project.title }, note: project.skills[skill] }));
}

/** Skills without a visible project are left out, so every skill has evidence. */
export const skillGroups = groups
  .map((group) => ({ ...group, skills: group.skills.filter((skill) => evidenceFor(skill).length > 0) }))
  .filter((group) => group.skills.length > 0);

export function levelFor(skill: string): Level {
  return evidenceFor(skill).length >= 2 ? "Experienced with" : "Familiar with";
}
