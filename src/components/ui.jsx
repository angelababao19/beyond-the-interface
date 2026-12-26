"use client";
import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { ImageOff } from "lucide-react";

export function SafeImage({ src, alt, className = "", sizes = "(max-width:768px) 100vw, 50vw", priority = false, contain = false }) {
  const [bad, setBad] = useState(false);
  if (bad || !src)
    return <div role="img" aria-label={alt} className={`grid place-items-center bg-gradient-to-br from-purple/25 to-pink/15 text-mute ${className}`}><ImageOff size={26} aria-hidden /></div>;
  return <div className={`relative overflow-hidden ${className}`}><Image src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setBad(true)} className={contain ? "object-contain" : "object-cover"} /></div>;
}
export function Section({ id, title, sub, children, className = "" }) {
  return (
    <section id={id} className={`scroll-mt-20 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5">
        {title && (
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 max-w-2xl">
            <h2 className="font-display text-3xl font-bold md:text-5xl">{title}</h2>
            {sub && <p className="mt-3 text-mute">{sub}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
export function Btn({ href, children, variant = "solid", external, ...p }) {
  const c = variant === "solid" ? "grad text-white glow" : "glass text-ink hover:border-pink/60";
  const cls = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition hover:-translate-y-0.5 ${c}`;
  if (!href) return <button className={cls} {...p}>{children}</button>;
  return <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
}
