import { githubConfig } from "@/data/site";
import { Section } from "./ui";
import Repos from "./Repos";

async function load() {
  try {
    const res = await fetch(`https://api.github.com/users/${githubConfig.username}/repos?sort=updated&per_page=100`,
      { headers: { Accept: "application/vnd.github+json" }, next: { revalidate: githubConfig.revalidateSeconds } });
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    return { repos: data.filter((r) => !(githubConfig.excludeForks && r.fork) && !(githubConfig.excludeArchived && r.archived))
      .map((r) => ({ id: r.id, name: r.name, description: r.description, language: r.language, stars: r.stargazers_count, forks: r.forks_count, updated: r.pushed_at || r.updated_at, url: r.html_url })) };
  } catch { return { repos: [], error: true }; }
}
export default async function Projects() {
  const { repos, error } = await load();
  return (
    <Section id="projects" title="Things I've Built." sub="A collection of my projects, experiments, and contributions."><Repos repos={repos} error={error} /></Section>
  );
}
