"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Eye } from "lucide-react";
import { certificates } from "@/data/certificates";
import { Btn, SafeImage, Section } from "./ui";

export default function Certificates() {
  const [c, setC] = useState(null);
  useEffect(() => {
    if (!c) return;
    const k = (e) => e.key === "Escape" && setC(null);
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [c]);
  return (
    <Section id="certificates" title="Certificates" sub="Completed learning and experiences.">
      <div className="grid gap-6 md:grid-cols-2">
        {certificates.map((x) => (
          <article key={x.title} className="glass overflow-hidden transition hover:-translate-y-1">
            <SafeImage src={x.image} alt={`Preview of ${x.title}`} className="aspect-[4/3] w-full" />
            <div className="p-6"><h3 className="font-semibold">{x.title}</h3>
              <p className="mt-1 text-sm text-pink">{x.issuer}{x.date && ` · ${x.date}`}</p>
              <p className="mt-2 text-sm text-mute">{x.description}</p>
              <div className="mt-4"><Btn variant="ghost" onClick={() => setC(x)}><Eye size={16} />View certificate</Btn></div></div>
          </article>
        ))}
      </div>
      <AnimatePresence>
        {c && (
          <motion.div role="dialog" aria-modal="true" aria-label={c.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setC(null)} className="fixed inset-0 z-[70] grid place-items-center bg-black/90 p-4">
            <button aria-label="Close preview" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10"><X /></button>
            <div onClick={(e) => e.stopPropagation()} className="w-full max-w-4xl"><SafeImage contain src={c.image} alt={c.title} sizes="90vw" className="h-[80vh] w-full" /></div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
