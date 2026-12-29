import { allProjects, hiddenRepos } from "@/content/projects";

export type Repo = { name: string; url: string; description: string | null; language: string | null };

const USER = "praygaa01";

/**
 * Lists public repositories that have no case study yet, refreshed once a day.
 * Uses GitHub's public API without a token. If GitHub cannot be reached, the
 * list is simply empty and projects.ts remains the source of truth.
 */
export async function getOtherRepos(): Promise<Repo[]> {
  try {
    const response = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(6_000),
    });
    if (!response.ok) return [];
    const repos: unknown = await response.json();
    if (!Array.isArray(repos)) return [];

    const known = new Set([
      ...hiddenRepos.map((name) => name.toLowerCase()),
      ...allProjects.map((project) => project.repo.split("/").pop()!.toLowerCase()),
    ]);
    return repos
      .filter((repo) => !repo.fork && !repo.archived && !repo.private && repo.description && !known.has(repo.name.toLowerCase()))
      .map((repo) => ({ name: repo.name, url: repo.html_url, description: repo.description, language: repo.language }));
  } catch {
    return [];
  }
}
