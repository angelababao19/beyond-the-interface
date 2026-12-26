"use client";
import { useMemo, useState } from "react";
import { Search, Star, GitFork, ExternalLink, Github, AlertTriangle, FolderGit2 } from "lucide-react";
import { Btn } from "./ui";
import { site } from "@/data/site";

const ago = (d) => { const days = Math.floor((Date.now() - new Date(d)) / 864e5); return days < 1 ? "today" : days < 31 ? `${days}d ago` : new Date(d).toLocaleDateString("en", { month: "short", year: "numeric" }); };
export function RepoSkeleton() { return <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{[0, 1, 2].map((i) => <div key={i} className="glass h-44 animate-pulse" />)}</div>; }

export default function Repos({ repos, error }) {
  const [q, setQ] = useState(""); const [lang, setLang] = useState("all"); const [sort, setSort] = useState("updated");
  const langs = useMemo(() => [...new Set(repos.map((r) => r.language).filter(Boolean))].sort(), [repos]);
  const list = useMemo(() => repos.filter((r) => (lang === "all" || r.language === lang) && `${r.name} ${r.description || ""}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === "stars" ? b.stars - a.stars : new Date(b.updated) - new Date(a.updated)), [repos, q, lang, sort]);
  if (error) return (
    <div className="glass flex flex-col items-center gap-4 p-10 text-center"><AlertTriangle className="text-pink" />
      <p className="text-mute">Repositories couldn’t load right now (GitHub may be rate limiting). You can browse them directly on GitHub.</p>
      <Btn href={site.github} external><Github size={16} />Open GitHub profile</Btn></div>);
  const field = "glass min-h-11 px-4 text-sm bg-card text-ink";
  return (
    <>
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
        <p className="text-sm text-mute md:mr-auto">{list.length} {list.length === 1 ? "repository" : "repositories"}</p>
        <label className="relative"><span className="sr-only">Search repositories</span><Search size={16} className="absolute left-3 top-3.5 text-mute" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search repositories" className={`${field} w-full pl-9 md:w-64`} /></label>
        <select aria-label="Filter by language" value={lang} onChange={(e) => setLang(e.target.value)} className={field}><option value="all">All languages</option>{langs.map((l) => <option key={l}>{l}</option>)}</select>
        <select aria-label="Sort repositories" value={sort} onChange={(e) => setSort(e.target.value)} className={field}><option value="updated">Recently updated</option><option value="stars">Most stars</option></select>
        <Btn href={site.github} external variant="ghost"><Github size={16} />GitHub profile</Btn>
      </div>
      {list.length === 0 ? <p className="glass p-10 text-center text-mute">No repositories match. Try clearing the search or language filter.</p> :
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((r) => (
            <article key={r.id} className="glass group flex flex-col p-6 transition hover:-translate-y-1 hover:border-pink/50">
              <div className="flex items-center gap-2"><FolderGit2 size={18} className="shrink-0 text-purple" /><h3 className="truncate font-semibold">{r.name}</h3></div>
              <p className="mt-2 line-clamp-3 flex-1 text-sm text-mute">{r.description || "No description provided."}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-mute">
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue" />{r.language || "Not specified"}</span>
                <span className="flex items-center gap-1"><Star size={13} />{r.stars}</span><span className="flex items-center gap-1"><GitFork size={13} />{r.forks}</span>
                <span>Updated {ago(r.updated)}</span></div>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-pink">View Repository <ExternalLink size={14} /></a>
            </article>))}
        </div>}
    </>
  );
}
