import { Hero, About, JourneyPreview, SkillsGrid, Contact } from "@/components/Home";
import Gallery from "@/components/Gallery";
import Certificates from "@/components/Certificates";
import Projects from "@/components/Projects";
import { RepoSkeleton } from "@/components/Repos";
import { Suspense } from "react";

export default function Page() {
  return (<><Hero /><About /><JourneyPreview /><Gallery /><Certificates /><SkillsGrid />
    <Suspense fallback={<div className="mx-auto max-w-6xl px-5 py-20"><RepoSkeleton /></div>}><Projects /></Suspense><Contact /></>);
}
