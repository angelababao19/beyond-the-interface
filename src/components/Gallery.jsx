"use client";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { gallery, galleryCategories } from "@/data/gallery";
import { SafeImage, Section } from "./ui";

export default function Gallery() {
  const [f, setF] = useState("all");
  const [i, setI] = useState(null);
  const list = gallery.filter((g) => f === "all" || g.category === f);
  const step = useCallback((d) => setI((v) => (v + d + list.length) % list.length), [list.length]);
  useEffect(() => {
    if (i === null) return;
    const k = (e) => { if (e.key === "Escape") setI(null); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    window.addEventListener("keydown", k); document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [i, step]);
  const cur = i !== null ? list[i] : null;
  return (
    <Section id="gallery" title="Gallery" sub="Moments from the Cebu Educational Tour.">
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter photos">
        {galleryCategories.map((c) => <button key={c.id} onClick={() => setF(c.id)} aria-pressed={f === c.id} className={`min-h-11 rounded-full px-4 text-sm transition ${f === c.id ? "grad text-white" : "glass text-mute hover:text-ink"}`}>{c.label}</button>)}
      </div>
      {list.length === 0 && <p className="glass p-8 text-center text-mute">No photos here yet. Add files to public/images/gallery and list them in src/data/gallery.js.</p>}
      <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        <AnimatePresence mode="popLayout">
          {list.map((g, n) => (
            <motion.button layout key={g.src} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} onClick={() => setI(n)}
              className="group glass block w-full break-inside-avoid overflow-hidden text-left" aria-label={`Open ${g.title}`}>
              <SafeImage src={g.src} alt={g.title} sizes="(max-width:640px) 100vw, 33vw" className={`w-full transition duration-500 group-hover:scale-[1.03] ${n % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`} />
              <div className="p-4"><p className="font-medium">{g.title}</p><p className="text-sm text-mute">{g.caption}</p></div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {cur && (
          <motion.div role="dialog" aria-modal="true" aria-label={cur.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-4" onClick={() => setI(null)}>
            <button aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10"><X /></button>
            {list.length > 1 && <><button aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 grid h-11 w-11 place-items-center rounded-full bg-white/10"><ChevronLeft /></button>
            <button aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 grid h-11 w-11 place-items-center rounded-full bg-white/10"><ChevronRight /></button></>}
            <motion.figure initial={{ scale: 0.95 }} animate={{ scale: 1 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-4xl">
              <SafeImage contain src={cur.src} alt={cur.title} sizes="90vw" className="h-[75vh] w-full" />
              <figcaption className="mt-3 text-center"><span className="font-medium">{cur.title}</span><span className="block text-sm text-mute">{cur.caption} · {i + 1}/{list.length}</span></figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
