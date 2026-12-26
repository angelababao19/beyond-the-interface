"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Code2, Cpu, Network, Glasses, Building2, Telescope, ChevronLeft, ChevronRight, Heart, MapPin, CalendarDays } from "lucide-react";
import { companies, tour } from "@/data/companies";
import { gallery } from "@/data/gallery";
import { reflections, journeyIntro, lookingBack } from "@/data/reflections";
import { Btn, SafeImage } from "./ui";

const IC = { Code2, Cpu, Network, Glasses, Building2, Telescope };
const H = ({ children }) => <h3 className="mb-2 mt-8 font-display text-lg font-semibold">{children}</h3>;

export default function Journey() {
  const [i, setI] = useState(0);
  const c = companies[i]; const r = reflections[c.id];
  const photos = gallery.filter((g) => g.company === c.id);
  const go = (n) => { setI((n + companies.length) % companies.length); };
  return (
    <>
      <section className="px-5 py-16 text-center md:py-24">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold sm:text-6xl"><span className="grad-text">{tour.title}</span></h1>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-mute"><span className="flex items-center gap-2"><CalendarDays size={16} />{tour.dates}</span><span className="flex items-center gap-2"><MapPin size={16} />{tour.location}</span></p>
          <p className="mt-6 text-xs tracking-[0.25em] text-pink">{journeyIntro.line}</p>
          <p className="mt-3 text-mute">Six stops in three days. Pick a company to read what we saw, what I learned, and what stayed with me.</p>
        </motion.div>
      </section>
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-6 px-5 pb-16 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <nav aria-label="Companies" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ul className="noscrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {companies.map((x, n) => { const I = IC[x.icon]; const on = n === i; return (
              <li key={x.id} className="shrink-0">
                <button onClick={() => setI(n)} aria-current={on ? "true" : undefined}
                  className={`flex min-h-12 w-full items-center gap-3 rounded-xl border px-4 py-2 text-left text-sm transition ${on ? "border-pink bg-pink/10 text-ink glow" : "border-white/10 bg-white/[0.03] text-mute hover:text-ink"}`}>
                  <I size={18} className={on ? "text-pink" : ""} /><span className="grad-text font-bold">{n + 1}</span>
                  <span className="whitespace-nowrap lg:whitespace-normal">{x.name}<span className="block text-xs text-blue">{x.day}</span><span className={`block text-xs ${reflections[x.id].badge ? "text-pink" : "text-mute"}`}>{reflections[x.id].tag}</span></span></button></li>); })}
          </ul>
        </nav>
        <div className="min-w-0">
          <div className="mb-4 flex items-center gap-3 text-sm text-mute" aria-live="polite">
            <span>Company {i + 1} of {companies.length}</span>
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"><motion.div className="grad h-full" animate={{ width: `${((i + 1) / companies.length) * 100}%` }} /></div>
          </div>
          <AnimatePresence mode="wait">
            <motion.article key={c.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.25 }} className="glass p-6 md:p-10">
              {r.badge && <span className="grad mb-3 inline-block rounded-full px-3 py-1 text-xs font-semibold text-white">★ {r.badge}</span>}
              <p className="mb-2 flex items-center gap-2 text-sm text-blue"><CalendarDays size={14} />{c.day} · {tour.location}</p>
              <h2 className="break-words font-display text-2xl font-bold md:text-4xl">{c.name}</h2>
              <p className="mt-2 text-pink">{c.intro}</p>
              <H>Background and overview</H><p className="text-mute">{c.overview}</p>
              <H>Services, products, or focus</H>
              <ul className="flex flex-wrap gap-2">{c.services.map((s) => <li key={s} className="rounded-full bg-white/10 px-3 py-1 text-sm">{s}</li>)}</ul>
              <H>Technologies and innovations encountered</H>
              <ul className="flex flex-wrap gap-2">{c.tech.map((s) => <li key={s} className="rounded-full border border-blue/50 bg-blue/10 px-3 py-1 text-sm">{s}</li>)}</ul>
              <H>Activities and demonstrations</H><p className="text-mute">{c.activities}</p>
              <H>What I learned</H><p className="text-mute">{c.learned}</p>
              <div className="relative mt-8 overflow-hidden rounded-2xl border border-pink/40 bg-gradient-to-br from-pink/10 via-purple/10 to-blue/10 p-6 glow">
                <h3 className="flex items-center gap-2 font-display text-lg font-semibold"><Heart size={18} className="text-pink" />My reflection</h3>
                <div className="mt-3 space-y-4 leading-relaxed">{r.paragraphs.map((t, k) => <p key={k}>{t}</p>)}</div></div>
              <H>Photos</H>
              <div className="grid gap-3 sm:grid-cols-2">
                {(photos.length ? photos : [{ src: "", title: `${c.name} photo` }]).map((p) => <SafeImage key={p.src || "x"} src={p.src} alt={p.title} sizes="(max-width:640px) 100vw, 40vw" className="aspect-video w-full rounded-xl" />)}
              </div>
            </motion.article>
          </AnimatePresence>
          <div className="mt-6 flex items-center justify-between gap-3">
            <Btn variant="ghost" onClick={() => go(i - 1)} aria-label="Previous company"><ChevronLeft size={16} />Previous</Btn>
            <Btn variant="ghost" href="/#journey-preview">Overview</Btn>
            <Btn onClick={() => go(i + 1)} aria-label="Next company">Next<ChevronRight size={16} /></Btn>
          </div>
        </div>
      </div>
      <section aria-labelledby="looking-back" className="mx-auto max-w-6xl px-5 pb-24">
        <div className="glass glow grid gap-6 p-6 md:p-10 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
          <div><h2 id="looking-back" className="grad-text font-display text-3xl font-bold md:text-4xl">{lookingBack.title}</h2>
            <p className="mt-4 border-l-2 border-pink pl-4 font-display text-lg italic">{lookingBack.closing}</p></div>
          <div className="min-w-0 space-y-4 text-mute">{lookingBack.paragraphs.map((t, k) => <p key={k}>{t}</p>)}</div>
        </div>
      </section>
    </>
  );
}
