"use client";
import { motion } from "motion/react";
import { Github, Linkedin, Facebook, Mail, ArrowRight, Quote, GraduationCap, Target, Lightbulb, Globe, Code2, Database, Network, Wrench, Compass } from "lucide-react";
import { site, profile } from "@/data/site";
import { companies, tour } from "@/data/companies";
import { skills } from "@/data/skills";
import { Btn, SafeImage, Section } from "./ui";

export function Hero() {
  return (
    <section id="home" className="scroll-mt-20 py-14 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-[1.2fr_1fr]">
        <div className="order-2 md:order-1">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-3 text-sm text-pink">{site.name}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="font-display text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">{site.owner}</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="grad-text mt-3 text-xl font-semibold sm:text-2xl">{site.title}</motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="mt-5 max-w-xl text-mute">{profile.intro}</motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap gap-3">
            <Btn href="/#about">Explore My Portfolio</Btn>
            <Btn href="/journey" variant="ghost">Discover My Cebu Journey</Btn>
          </motion.div>
          <div className="mt-6 flex gap-2">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="glass grid h-11 w-11 place-items-center hover:text-pink"><Github size={18} /></a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="glass grid h-11 w-11 place-items-center hover:text-pink"><Linkedin size={18} /></a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="order-1 mx-auto w-full max-w-[18rem] md:order-2 md:max-w-sm">
          <div className="grad glow rounded-[2rem] p-1">
            <SafeImage src={site.profileImage} alt={`Portrait of ${site.owner}`} priority sizes="(max-width:768px) 288px, 384px" className="aspect-[4/5] w-full rounded-[1.8rem] bg-bg2" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
export function About() {
  const cards = [[GraduationCap, "Studying", `${profile.program} · ${profile.yearLevel} · ${profile.school}`], [Lightbulb, "How I learn", profile.learning], [Target, "Where I'm headed", profile.goals]];
  return (
    <Section id="about" title="About me" sub="The person behind the interface.">
      <p className="glass mb-5 p-6 text-mute md:p-8">{profile.aboutIntro}</p>
      <div className="grid gap-5 md:grid-cols-3">
        {cards.map(([I, t, d]) => <div key={t} className="glass p-6"><I className="text-pink" /><h3 className="mt-4 font-semibold">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div>)}
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <div className="glass p-6"><h3 className="font-semibold">Interests in IT</h3>
          <div className="mt-3 flex flex-wrap gap-2">{profile.interests.map((i) => <span key={i} className="rounded-full border border-purple/40 bg-purple/10 px-3 py-1 text-sm">{i}</span>)}</div></div>
        <figure className="glass border-l-2 border-l-pink p-6"><Quote className="text-pink" size={20} /><blockquote className="mt-2 italic text-mute">{profile.quote}</blockquote></figure>
      </div>
    </Section>
  );
}
export function JourneyPreview() {
  return (
    <Section id="journey-preview" title={tour.title} sub={`${tour.dates} · ${tour.location}`}>
      <div className="glass grid overflow-hidden md:grid-cols-2">
        <SafeImage src="/images/gallery/group-photos/group_photo1.jpg" alt="Cebu Educational Tour group photo" className="aspect-video md:aspect-auto md:min-h-[22rem]" />
        <div className="p-6 md:p-8">
          <p className="text-mute">Three days, six stops: from business software and industrial IoT to networking labs, VR, SaaS culture, and a planetarium. Each stop has notes, photos, and what I took away.</p>
          <ol className="mt-5 space-y-2">{companies.map((c, i) => <li key={c.id} className="flex gap-3 text-sm"><span className="grad-text font-bold">{i + 1}</span>{c.name}</li>)}</ol>
          <div className="mt-6"><Btn href="/journey">Explore My Journey <ArrowRight size={16} /></Btn></div>
        </div>
      </div>
    </Section>
  );
}
const IC = { Globe, Code2, Database, Network, Wrench, Compass };
export function SkillsGrid({ preview }) {
  return (
    <Section id="skills" title="Skills" sub="What I work with, grouped by area. Exploring items are still learning.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => { const I = IC[s.icon]; return (
          <div key={s.cat} className={`glass p-6 transition hover:-translate-y-1 ${s.exploring ? "border-dashed border-blue/50" : ""}`}>
            <div className="flex items-center gap-3"><I className="text-pink" size={20} /><h3 className="font-semibold">{s.cat}</h3></div>
            <p className="mt-2 text-sm text-mute">{s.note}</p>
            <div className="mt-4 flex flex-wrap gap-2">{(preview ? s.items.slice(0, 3) : s.items).map((i) => <span key={i} className="rounded-full bg-white/10 px-3 py-1 text-xs">{i}</span>)}</div>
          </div>); })}
      </div>
    </Section>
  );
}
export function Contact() {
  const L = [[Mail, "Email", site.email, `mailto:${site.email}`], [Github, "GitHub", "angelababao19", site.github], [Linkedin, "LinkedIn", "Angela Babao", site.linkedin], [Facebook, "Facebook", "angela.babao09", site.facebook]];
  return (
    <Section id="contact" title="Let's connect" sub="Open to learning opportunities, internships, and conversations about tech.">
      <div className="grid gap-4 sm:grid-cols-2">
        {L.map(([I, l, v, h]) => <a key={l} href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="glass flex items-center gap-4 p-5 transition hover:border-pink/60"><I className="text-pink" /><span><span className="block text-xs text-mute">{l}</span><span className="break-all">{v}</span></span></a>)}
      </div>
    </Section>
  );
}
