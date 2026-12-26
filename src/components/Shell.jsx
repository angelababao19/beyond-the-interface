"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig, motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUp, Github, Linkedin, Facebook, Mail } from "lucide-react";
import { nav, site } from "@/data/site";

function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    if (path !== "/") return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    nav.forEach((n) => { const el = document.getElementById(n.id); el && io.observe(el); });
    return () => io.disconnect();
  }, [path]);
  const cur = (n) => (path === "/journey" ? n.id === "journey" : n.id === active);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-bg/70 backdrop-blur-lg">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="/" className="font-display text-sm font-bold tracking-wide grad-text">BEYOND THE INTERFACE</a>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n.id}><a href={n.href} aria-current={cur(n) ? "page" : undefined}
              className={`relative rounded-full px-3 py-2 text-sm transition ${cur(n) ? "text-ink" : "text-mute hover:text-ink"}`}>
              {cur(n) && <motion.span layoutId="pill" className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-pink/50" />}{n.label}</a></li>
          ))}
        </ul>
        <button className="grid h-11 w-11 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 bg-bg2 lg:hidden">
            {nav.map((n) => (
              <li key={n.id}><a href={n.href} onClick={() => setOpen(false)} className={`block px-6 py-4 text-base ${cur(n) ? "text-pink" : "text-ink"}`}>{n.label}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
function Progress() {
  const { scrollYProgress, scrollY } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [show, setShow] = useState(false);
  useEffect(() => scrollY.on("change", (v) => setShow(v > 600)), [scrollY]);
  return (
    <>
      <motion.div style={{ scaleX: x }} className="grad fixed inset-x-0 top-0 z-[60] h-0.5 origin-left" />
      {show && <button aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="glass glow fixed bottom-5 right-5 z-50 grid h-11 w-11 place-items-center rounded-full"><ArrowUp size={18} /></button>}
    </>
  );
}
function Footer() {
  const L = [[Github, site.github, "GitHub"], [Linkedin, site.linkedin, "LinkedIn"], [Facebook, site.facebook, "Facebook"], [Mail, `mailto:${site.email}`, "Email"]];
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-mute sm:flex-row">
        <p>© {new Date().getFullYear()} {site.owner}. {site.tagline}</p>
        <div className="flex gap-2">{L.map(([I, h, l]) => <a key={l} href={h} aria-label={l} target="_blank" rel="noopener noreferrer" className="grid h-11 w-11 place-items-center rounded-full hover:text-pink"><I size={18} /></a>)}</div>
      </div>
    </footer>
  );
}
export default function Shell({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="orb absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-purple/20 blur-[120px]" />
        <div className="orb absolute -right-40 top-1/2 h-[26rem] w-[26rem] rounded-full bg-pink/15 blur-[120px]" style={{ animationDelay: "-6s" }} />
      </div>
      <Progress /><Navbar />
      <main className="pt-16">{children}</main>
      <Footer />
    </MotionConfig>
  );
}
