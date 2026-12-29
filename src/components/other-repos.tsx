import { getOtherRepos } from "@/lib/github";

export async function OtherRepos() {
  const repos = await getOtherRepos();
  if (repos.length === 0) return null;
  return (
    <div className="mt-24 lg:mt-32">
      <h3 className="text-2xl font-[560] tracking-tight">Also on GitHub</h3>
      <ul className="mt-6 border-b border-line">
        {repos.map((repo) => (
          <li key={repo.name} className="grid gap-x-10 gap-y-1 border-t border-line py-4 lg:grid-cols-12">
            <a href={repo.url} target="_blank" rel="noreferrer" className="font-[560] hover:text-lime lg:col-span-4">
              {repo.name}
            </a>
            <p className="text-muted lg:col-span-6">{repo.description}</p>
            <p className="tech text-muted lg:col-span-2">{repo.language}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
