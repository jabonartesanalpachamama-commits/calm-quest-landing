import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import AiChatWidget from "@/components/AiChatWidget";
import Header from "@/components/Header";
import FloatingCTA from "@/components/FloatingCTA";
import Seo from "@/components/Seo";
import SiteFooter from "@/components/SiteFooter";
import { useVisualSettings } from "@/hooks/useVisualSettings";
import { fadeUp } from "@/components/landing";
import { PROGRAMS } from "@/data/programas";
import { ProgramLink, ProgramPhoto } from "@/components/reactbits/ProgramPhoto";


const useDesktop = () => {
  const [d, setD] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 768px)");
    const on = () => setD(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return d;
};

const ENTER = { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const };

const ProgramCard = ({ p, i, reduce }: { p: (typeof PROGRAMS)[number]; i: number; reduce: boolean }) => {
  const mediaRef = useRef<HTMLDivElement>(null);
  const desktop = useDesktop();
  const parallax = desktop && !reduce;
  const { scrollYProgress } = useScroll({ target: mediaRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const enter = (delay: number) => reduce ? {} : {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { ...ENTER, delay },
  };
  return (
    <article className="program-card group grid grid-cols-1 md:grid-cols-2 bg-brand-cream p-2">
      <motion.div {...enter(0)} className={i % 2 === 1 ? "md:order-2" : ""}>
        <div ref={mediaRef} className="program-card-media relative h-60 md:h-full md:min-h-[443px] overflow-hidden">
          <motion.div className={parallax ? "absolute inset-x-0 top-[-6%] h-[112%]" : "absolute inset-0"} style={parallax ? { y } : undefined}>
            <ProgramPhoto item={p} first={i === 0} sizes="(min-width: 768px) 600px, 100vw" className="program-card-photo" />
          </motion.div>
        </div>
      </motion.div>
      <motion.div {...enter(0.1)} className="flex flex-col justify-center gap-5 p-6 md:p-12 lg:p-14">
        <h2 className="program-card-title text-foreground">{p.title}</h2>
        <ul className="flex flex-wrap gap-2" aria-label="Características">
          {p.features.map(f => <li key={f} className="program-chip">{f}</li>)}
        </ul>
        <div className="mt-2 space-y-2" style={{ fontFamily: "var(--font-body)" }}>
          <p className="text-brand-mauve">{p.subtitle}</p>
          <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
        </div>
        <ProgramLink item={p} />
      </motion.div>
    </article>
  );
};

const Programas = () => {
  const { settings, palette } = useVisualSettings();
  const reduce = useReducedMotion();
  return (
    <div className="min-h-screen relative flex flex-col pb-20 md:pb-0">
      <Seo
        title="Mis programas y espacios | SantoSha"
        description="Curso de iniciación al yoga, Sabiduría Cíclica y acompañamiento 1:1 de yoga y meditación con Fransury González. Atención virtual."
        path="/programas"
      />
      <FloatingCTA scrollTo="#lista-programas" ctaText="Ver programas" subText="Formación & Acompañamiento" />
      <Header palette={palette} brandName={settings?.brandName} />
      <main className="flex-grow">
        <section className="px-6 pt-24 pb-20 md:pt-36 md:pb-32 text-center">
          <motion.div initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.15 } } }} className="max-w-3xl mx-auto">
            <motion.p variants={fadeUp} className="text-[10px] uppercase tracking-[0.35em] text-brand-mauve">Formación &amp; Acompañamiento</motion.p>
            <motion.h1 variants={fadeUp} className="mt-6 text-foreground">Mis programas y espacios</motion.h1>
            <motion.span variants={fadeUp} aria-hidden="true" className="block mx-auto w-12 h-px bg-brand-gold my-8" />
            <motion.p variants={fadeUp} className="text-base md:text-lg text-muted-foreground max-w-[46ch] mx-auto">
              Recorridos para comprender lo que vives y recuperar tu equilibrio.
            </motion.p>
          </motion.div>
        </section>
        <div id="lista-programas" className="scroll-mt-28 px-4 md:px-6 pb-20 md:pb-28">
          <div className="programs-list mx-auto flex max-w-[1200px] flex-col gap-4 md:gap-6">
            {PROGRAMS.map((p, i) => <ProgramCard key={p.href} p={p} i={i} reduce={!!reduce} />)}
          </div>
        </div>
        <section className="px-6 py-16 md:py-24 text-center border-t border-border">
          <p className="text-[10px] uppercase tracking-[0.35em] text-brand-mauve">Clases privadas por videollamada</p>
          <Link to="/acompanamiento-individual" className="mt-5 inline-block font-serif font-light uppercase tracking-[0.12em] text-lg md:text-xl text-foreground underline decoration-brand-gold decoration-1 underline-offset-[8px] hover:text-brand-ink transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold focus-visible:ring-offset-4">
            Yoga y meditación 1:1
          </Link>
        </section>
      </main>
      <SiteFooter palette={palette} />
      <AiChatWidget pageSlug="programas" />
    </div>
  );
};

export default Programas;
