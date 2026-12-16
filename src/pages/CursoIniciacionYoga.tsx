import type React from "react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion";
import AiChatWidget from "@/components/AiChatWidget";
import Header from "@/components/Header";
import Seo from "@/components/Seo";
import SiteFooter from "@/components/SiteFooter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getWhatsAppUrl } from "@/lib/utils";
import { useVisualSettings } from "@/hooks/useVisualSettings";
import fransuryYogaCursoWide from "@/assets/fransury-yoga-curso-wide.webp";
import fransuryAcompana from "@/assets/fransury-acompana.webp";
import { DrawLine } from "@/components/landing/ScrollReveal";
import { ScrollFillText } from "@/components/landing/ScrollFillText";
import { EASE, REDUCED_MOTION } from "@/components/landing";
import {
  AHORRO, AHORRO_PORCENTAJE, FAQS, HORARIO_MODULOS, MODULOS, PRECIO_ANUAL, PRECIO_MODULO, PRECIO_SIN_DESCUENTO, miles,
} from "@/data/cursoIniciacion";

const HERO_IMAGE = fransuryYogaCursoWide;
const WA_URL = getWhatsAppUrl("Hola Fransury, quiero información para inscribirme al Curso de Iniciación al Yoga.");
const BOLD_MODULO = "https://checkout.bold.co/payment/LNK_FGBEX3L6X9";
const BOLD_ANUAL = "https://checkout.bold.co/payment/LNK_XB1KU5ZXEA";
const INSCRIPCION_ID = "curso-inscripcion";

const DATOS: { count?: number; text: string }[] = [
  { count: 6, text: "módulos" },
  { text: "Un fin de semana por módulo" },
  { text: "Primer módulo: 19 de febrero de 2027" },
  { text: "100 % virtual" },
];

const BENEFICIOS = [
  { title: "Práctica en vivo conmigo", text: "en un grupo pequeño, por internet." },
  { title: "Cada ejercicio explicado", text: "qué hacemos, cómo se hace y para qué sirve." },
  { title: "Material para practicar en casa", text: "PDF, audios guiados y una bitácora." },
];

type Item = { text: string; note?: string };
const RECIBES: { title: string; items: Item[]; wide?: boolean }[] = [
  {
    title: "En cada encuentro",
    items: [
      { text: "Explicación de lo que vamos a hacer y para qué" },
      { text: "Práctica de Kundalini Yoga en vivo" },
      { text: "Respiración, movimiento, mantras y meditación", note: "Los kriyas son secuencias de ejercicios con respiración." },
      { text: "Un momento para conversar lo que viviste en la práctica" },
      { text: "Grabación de cada encuentro, que te envío por correo" },
    ],
  },
  {
    title: "Para practicar entre un módulo y otro",
    items: [
      { text: "PDF de apoyo temático" },
      { text: "Audio guiado de meditación o pranayama", note: "El pranayama son ejercicios de respiración." },
      { text: "Una práctica diaria de 21 o 40 días" },
      { text: "Una bitácora para anotar cómo te va" },
    ],
  },
  {
    title: "Entre un módulo y otro",
    wide: true,
    items: [
      { text: "Sadhanas y prácticas grupales: un domingo entre cada módulo, de 7:00 a 9:00 a. m. (hora de Colombia). Hacemos kriya y meditación para sostener el grupo e interiorizar la práctica. Están incluidas en el precio." },
      { text: "Sadhana Acuario: una práctica de cuarentena que programo entre el módulo 5 y el 6. Está incluida en el precio." },
    ],
  },
];

const CIFRAS = [
  { value: 20, label: "años de autoconocimiento" },
  { value: 7, label: "años acompañando procesos terapéuticos" },
  { value: 8, label: "años de meditación diaria" },
];

const FORMACION = [
  "Profesorado de Kundalini Yoga, Happy Yoga Colombia, avalado por KRY International (2021)",
  "Psicóloga, Universidad Cooperativa de Colombia (2009)",
  "Terapeuta Transpersonal de Pareja (2024)",
];

const PARA_TI = [
  { title: "Nunca has hecho yoga", desc: "Empezamos desde lo básico y te explico cada ejercicio antes de hacerlo." },
  { title: "Ya practicas y quieres entender más", desc: "Vemos con más detalle la filosofía, la anatomía yóguica y las técnicas del Kundalini Yoga." },
  { title: "Quieres aprender en grupo", desc: "Es un grupo limitado por clase, y yo te guío y respondo tus preguntas." },
];

const INCLUIDO_SIEMPRE = ["Grabación de cada encuentro", "Sadhanas y prácticas grupales"];
const PLAN_MODULO = ["Los encuentros en vivo del módulo", "PDF de apoyo del módulo", "Audio guiado de meditación o pranayama", "Prácticas sugeridas entre encuentros", ...INCLUIDO_SIEMPRE];
const PLAN_ANUAL = ["Tu lugar asegurado en los 6 módulos", "Todo el material de apoyo", "Prácticas diarias de 21 o 40 días", "Pago único para los 6 módulos", ...INCLUIDO_SIEMPRE];

const JSONLD = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Curso de Iniciación al Yoga",
    description: "Curso de iniciación al Kundalini Yoga: 6 módulos en un año con encuentros bimensuales, 100% virtual.",
    provider: { "@type": "Person", name: "Fransury González" },
    offers: [
      { "@type": "Offer", name: "Pago por módulo", price: String(PRECIO_MODULO), priceCurrency: "USD" },
      { "@type": "Offer", name: "Anualidad", price: String(PRECIO_ANUAL), priceCurrency: "USD" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

/* ---------- Movimiento (local a esta página): 0,5 a 0,8 s, ease-out, una sola vez ---------- */
const still = REDUCED_MOTION;
const rise = { hidden: still ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } } };
const drawX = { hidden: { scaleX: still ? 1 : 0 }, show: { scaleX: 1, transition: { duration: 0.8, ease: EASE } } };
const drawY = { hidden: { scaleY: still ? 1 : 0 }, show: { scaleY: 1, transition: { duration: 0.8, ease: EASE } } };
const cascade = (s = 0.08) => ({ hidden: {}, show: { transition: { staggerChildren: s } } });
const view = { initial: (still ? false : "hidden") as false | "hidden", whileInView: "show" as const, viewport: { once: true, margin: "-60px" } };

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2";
const BTN = `inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-center text-[11px] tracking-[0.24em] uppercase border transition-colors duration-500 ${FOCUS}`;
const BTN_DARK = `${BTN} border-brand-ink bg-brand-ink text-primary-foreground hover:bg-transparent hover:text-brand-ink`;
const BTN_OUTLINE = `${BTN} border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-primary-foreground`;
const BTN_LIGHT = `${BTN} border-primary-foreground bg-primary-foreground text-brand-ink hover:bg-transparent hover:text-primary-foreground focus-visible:ring-offset-brand-ink`;
const BTN_LIGHT_OUTLINE = `${BTN} border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-brand-ink focus-visible:ring-offset-brand-ink`;
const EYEBROW = "block text-[11px] tracking-[0.3em] uppercase";
const LINK = `inline-flex md:inline items-center min-h-[44px] md:min-h-0 underline underline-offset-4 decoration-brand-gold ${FOCUS}`;

const useMedia = (query: string) => {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
};

/** Número que cuenta una vez al entrar en pantalla; el lector de pantalla recibe el valor final. */
const CountUp = ({ to, prefix = "" }: { to: number; prefix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-40px" });
  const [n, setN] = useState(still ? to : 0);
  useEffect(() => {
    if (!seen || still) return;
    const controls = animate(0, to, { duration: 0.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => controls.stop();
  }, [seen, to]);
  return (
    <span ref={ref} className="inline-block text-center tabular-nums" style={{ minWidth: `${(prefix + to).length}ch` }}>
      <span aria-hidden="true">{prefix}{n}</span>
      <span className="sr-only">{prefix}{to}</span>
    </span>
  );
};

/** Título que aparece palabra por palabra. */
const WordsTitle = ({ text, className = "" }: { text: string; className?: string }) => (
  <motion.h1 aria-label={text} className={className} initial={still ? false : "hidden"} animate="show" variants={cascade(0.09)}>
    {text.split(" ").map((w, i, all) => (
      <span key={i} aria-hidden="true">
        <motion.span variants={rise} className="inline-block">{w}</motion.span>
        {i < all.length - 1 ? " " : ""}
      </span>
    ))}
  </motion.h1>
);

const SectionHead = ({ eyebrow, title, sub, center = true, light = false }: { eyebrow: string; title: string; sub?: React.ReactNode; center?: boolean; light?: boolean }) => (
  <motion.div {...view} variants={cascade(0.1)} className={`space-y-2 md:space-y-4 ${center ? "text-center max-w-3xl mx-auto" : ""}`}>
    <motion.span variants={rise} className={`${EYEBROW} ${light ? "text-primary-foreground" : "text-brand-mauve"}`}>{eyebrow}</motion.span>
    <motion.h2 variants={rise} className={light ? "text-primary-foreground" : "text-foreground"}>{title}</motion.h2>
    {sub && <motion.p variants={rise} className={`font-light ${light ? "text-primary-foreground" : "text-muted-foreground"}`}>{sub}</motion.p>}
  </motion.div>
);

/** Lista con viñeta dorada; cada línea entra escalonada cuando un ancestro la anima. */
const Bullets = ({ items, light = false }: { items: Item[]; light?: boolean }) => (
  <ul className="space-y-1 md:space-y-4">
    {items.map(({ text, note }) => (
      <motion.li key={text} variants={rise} className="flex items-start gap-3 text-left text-[15px] leading-relaxed">
        <span aria-hidden="true" className="mt-[0.6em] w-1.5 h-1.5 shrink-0 bg-brand-gold" />
        <span>
          {text}
          {note && <span className={`block mt-1 text-xs ${light ? "text-primary-foreground/90" : "text-muted-foreground"}`}>{note}</span>}
        </span>
      </motion.li>
    ))}
  </ul>
);

/** Borde fino que se dibuja lado a lado al entrar. */
const DrawnBorder = ({ tone = "bg-brand-mauve/40" }: { tone?: string }) => (
  <span aria-hidden="true" className="pointer-events-none absolute inset-0">
    <motion.span variants={drawX} className={`absolute top-0 inset-x-0 h-px origin-left ${tone}`} />
    <motion.span variants={drawY} className={`absolute right-0 inset-y-0 w-px origin-top ${tone}`} />
    <motion.span variants={drawX} className={`absolute bottom-0 inset-x-0 h-px origin-right ${tone}`} />
    <motion.span variants={drawY} className={`absolute left-0 inset-y-0 w-px origin-bottom ${tone}`} />
  </span>
);

/** Franja de transición suave entre dos fondos. */
const Fade = ({ className }: { className: string }) => <div aria-hidden="true" className={`h-6 md:h-24 bg-gradient-to-b ${className}`} />;

/** Filete dorado de progreso de lectura, pegado bajo el encabezado. */
const ReadingProgress = () => {
  const { scrollYProgress } = useScroll();
  return (
    <div aria-hidden="true" className="sticky top-[72px] md:top-[80px] z-40 h-0">
      <motion.div style={{ scaleX: scrollYProgress }} className="h-[2px] bg-brand-gold origin-left" />
    </div>
  );
};

const ModuleItem = ({ m, dimmed, onActive }: { m: (typeof MODULOS)[number]; dimmed: boolean; onActive: (num: string, on: boolean) => void }) => {
  const ref = useRef<HTMLLIElement>(null);
  const active = useInView(ref, { margin: "-42% 0px -42% 0px" });
  useEffect(() => { onActive(m.num, active); }, [active, m.num, onActive]);
  return (
    <motion.li ref={ref} variants={rise} className="relative pl-9 md:pl-12 py-2 md:py-6 border-b border-border last:border-b-0">
      <span aria-hidden="true" className={`absolute left-0 top-[1.9rem] w-[11px] h-[11px] rounded-full border border-brand-gold transition-colors duration-500 ${active ? "bg-brand-gold" : "bg-background"}`} />
      <div className={`text-foreground transition-opacity duration-500 ease-out motion-reduce:transition-none ${dimmed ? "opacity-70" : "opacity-100"}`}>
        <h3>
          <span className="block text-[11px] tracking-[0.3em]">{m.num}</span>
          <span className="block mt-2">{m.title}</span>
        </h3>
        <p className="mt-2 text-sm font-medium">{m.fechas}</p>
        <p className="mt-3 font-light">{m.desc}</p>
      </div>
    </motion.li>
  );
};

/** Línea de tiempo: el filete se dibuja al bajar y el módulo cercano al centro queda resaltado. */
const ModulesTimeline = () => {
  const [active, setActive] = useState<string[]>([]);
  const onActive = useRef((num: string, on: boolean) =>
    setActive((prev) => (on ? (prev.includes(num) ? prev : [...prev, num]) : prev.filter((n) => n !== num)))).current;
  return (
    <motion.ol {...view} variants={cascade()} className="relative max-w-3xl mx-auto">
      <span aria-hidden="true" className="absolute left-[5px] top-3 bottom-3 w-px bg-brand-gold/25" />
      <DrawLine vertical className="absolute left-[5px] top-3 bottom-3 w-px" />
      {MODULOS.map((m) => (
        <ModuleItem key={m.num} m={m} onActive={onActive} dimmed={!still && active.length > 0 && !active.includes(m.num)} />
      ))}
    </motion.ol>
  );
};

export const Price = ({ value }: { value: number }) => (
  <p className="flex items-baseline justify-center gap-2">
    <span className="font-serif text-5xl">{value}</span><span className="text-xs tracking-[0.2em]">USD</span>
  </p>
);

const CursoIniciacionYoga = () => {
  const { settings, palette } = useVisualSettings();
  const heroRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const wide = useMedia("(min-width: 1280px)");
  const { scrollY } = useScroll();
  // Parallax leve solo en escritorio; empieza cuando el borde superior ya quedó bajo el encabezado.
  const heroY = useTransform(scrollY, [40, 840], [0, 44]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { rootMargin: "-80px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const goInscripcion = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(INSCRIPCION_ID)?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className={`min-h-screen ${palette.background} ${palette.foreground} relative flex flex-col overflow-x-clip pb-[calc(5rem+env(safe-area-inset-bottom))] min-[860px]:pb-0`}>
      <Seo
        title="Curso de Iniciación al Yoga online | SantoSha"
        description="Curso de iniciación al Kundalini Yoga con Fransury González: 6 módulos en un año con encuentros bimensuales, 100% virtual."
        path="/curso-iniciacion-yoga"
        jsonLd={JSONLD}
      />
      {/* El botón del asistente sube en móvil solo mientras la barra fija de esta página está visible. */}
      <style>{`@media (max-width: 859px) {
        .curso-chat-raised .bottom-5 { bottom: calc(5.75rem + env(safe-area-inset-bottom)) !important; }
        .curso-chat-raised .bottom-24, .curso-chat-raised [class*="bottom-[5.5rem]"] { bottom: calc(10rem + env(safe-area-inset-bottom)) !important; }
      }`}</style>
      <Header palette={palette} brandName={settings?.brandName} />
      <ReadingProgress />

      <main className="flex-grow">
        {/* 1) Hero */}
        <section ref={heroRef} className="relative overflow-hidden flex flex-col bg-brand-ink xl:block xl:h-[clamp(560px,56.25vw,860px)]">
          {/* Foto horizontal completa (1672×941): bloque 16:9 arriba en móvil; fondo de toda la sección en escritorio. */}
          <div className="relative w-full aspect-[16/9] overflow-hidden xl:absolute xl:inset-0 xl:aspect-auto">
            <motion.div className="absolute inset-0" style={wide && !still ? { y: heroY } : undefined}>
              <motion.img src={HERO_IMAGE} alt="Fransury González practicando yoga con bloques sobre un tapete de corcho"
                loading="eager" {...{ fetchpriority: "high" }}
                initial={still ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full h-full object-cover object-center" />
            </motion.div>
            <div aria-hidden="true" className="absolute inset-0 bg-brand-mauve/10" />
            <div aria-hidden="true" className="xl:hidden absolute inset-x-0 bottom-0 h-[20%] bg-gradient-to-b from-transparent to-brand-ink" />
            {/* Capa ciruela solo detrás del texto: se desvanece antes del rostro y de las piernas. */}
            <div aria-hidden="true" className="hidden xl:block absolute top-0 left-0 w-[47%] h-[68%]"
              style={{
                background: "linear-gradient(to right, hsl(var(--brand-ink) / 0.88), hsl(var(--brand-ink) / 0.74) 85%, transparent)",
                maskImage: "linear-gradient(to bottom, black 92%, transparent)",
                WebkitMaskImage: "linear-gradient(to bottom, black 92%, transparent)",
              }} />
          </div>
          <motion.div initial={still ? false : "hidden"} animate="show" variants={cascade(0.1)}
            className="relative w-full max-w-6xl mx-auto px-6 pt-6 pb-8 xl:mx-0 xl:max-w-none xl:px-[4vw] xl:pt-[2.6vw] xl:pb-0 text-primary-foreground">
            <div className="max-w-xl xl:max-w-[37vw] space-y-3.5 xl:space-y-[1vw]">
              <motion.span variants={rise} className={EYEBROW}>Curso en vivo · 100 % virtual</motion.span>
              <WordsTitle text="Curso de iniciación al yoga" className="text-primary-foreground xl:!text-[clamp(38px,3vw,52px)] xl:!leading-[1.15]" />
              <motion.p variants={rise} className="text-lg font-light">
                Aprende yoga y meditación paso a paso, en vivo, en una comunidad cercana y conmigo como tu maestra.
              </motion.p>
              <motion.div variants={rise} className="space-y-1 text-sm">
                <p>6 módulos · Grupo limitado por clase · 100 % virtual</p>
                <p>Puedes pagar por módulo o anualidad.</p>
              </motion.div>
              <motion.div variants={rise} className="flex flex-col sm:flex-row gap-3 pt-2 xl:pt-0 xl:whitespace-nowrap xl:[&>a]:px-4">
                <a href={`#${INSCRIPCION_ID}`} onClick={goInscripcion} className={BTN_LIGHT}>Quiero inscribirme</a>
                <Link to="/clase-gratuita" className={BTN_LIGHT_OUTLINE}>Probar una clase gratis</Link>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* 2) Franja de datos */}
        <section aria-label="Datos del curso" className="bg-brand-cream px-6">
          <motion.ul {...view} variants={cascade(0.1)} className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 border-y border-brand-gold/70">
            {DATOS.map((d) => (
              <motion.li key={d.text} variants={rise}
                className="px-3 sm:px-4 py-7 flex items-center justify-center text-center text-[15px] text-foreground border-brand-gold/70 [&:nth-child(even)]:border-l [&:nth-child(n+3)]:border-t lg:[&:nth-child(n+3)]:border-t-0 lg:[&:not(:first-child)]:border-l">
                <span>{d.count !== undefined && <><CountUp to={d.count} />{" "}</>}{d.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        </section>

        {/* 3) Intro */}
        <section className="px-6 py-14 md:py-24 bg-gradient-to-b from-brand-cream to-background">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-start">
            <div className="space-y-4 md:space-y-6">
              <SectionHead center={false} eyebrow="Para quien quiere empezar" title="Aprende yoga desde cero e integra esta disciplina a tu vida diaria" />
              <motion.p {...view} variants={rise} className="text-muted-foreground font-light">
                Este curso tiene 6 módulos y los puedes tomar por separado. Hay un módulo nuevo cada dos meses, con práctica en vivo conmigo y material para que practiques en casa entre un encuentro y otro.
              </motion.p>
              <div className="border-l border-brand-gold pl-5 space-y-1 text-lg text-foreground">
                <ScrollFillText animated dim={0.3} text="«Quiero hacer yoga, pero no sé por dónde empezar.»" />
                <ScrollFillText animated dim={0.3} text="«Empiezo y a la semana lo dejo.»" />
              </div>
            </div>
            <motion.ol {...view} variants={cascade(0.14)} className="border-t border-border">
              {BENEFICIOS.map((b, i) => (
                <motion.li key={b.title} variants={rise} className="flex items-start gap-5 py-2 md:py-6 border-b border-border">
                  <span aria-hidden="true" className="font-serif text-4xl leading-none text-brand-gold w-8 shrink-0">{i + 1}</span>
                  <p className="text-foreground">
                    <strong className="block font-semibold">{b.title}</strong>
                    <span className="block">{b.text}</span>
                  </p>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </section>

        {/* 4) ¿Es este curso para ti? */}
        <section className="px-6 py-14 md:py-24 bg-gradient-to-b from-background to-brand-cream">
          <div className="max-w-6xl mx-auto space-y-4 md:space-y-10">
            <SectionHead eyebrow="Para quién es" title="¿Es este curso para ti?" sub="Si nunca hiciste yoga, o ya practicas y quieres entender qué haces." />
            <motion.ul {...view} variants={cascade(0.12)} className="grid md:grid-cols-3 gap-3 md:gap-6">
              {PARA_TI.map((p) => (
                <motion.li key={p.title} variants={rise} className="flex">
                  <div className="group w-full bg-background border border-brand-mauve/40 px-7 py-2 md:p-7 space-y-2 md:space-y-4 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-brand-gold hover:shadow-[0_10px_26px_hsl(var(--brand-ink)/0.1)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <h3 className="text-foreground">{p.title}</h3>
                    <span aria-hidden="true" className="block w-10 h-px bg-brand-gold transition-[width] duration-700 ease-out group-hover:w-24 motion-reduce:transition-none" />
                    <p className="text-muted-foreground font-light">{p.desc}</p>
                  </div>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* 5) Módulos */}
        <section className="px-6 py-14 md:py-24 bg-brand-cream">
          <div className="max-w-6xl mx-auto space-y-4 md:space-y-10">
            <SectionHead eyebrow="El recorrido" title="Los 6 módulos del curso"
              sub="Cada módulo se toma por separado. Sale uno nuevo cada dos meses." />
            <motion.p {...view} variants={rise} className="max-w-3xl mx-auto border-y border-brand-gold/70 py-4 text-center text-[15px] text-foreground">
              {HORARIO_MODULOS}
            </motion.p>
            <ModulesTimeline />
          </div>
        </section>

        {/* 6) Lo que recibes */}
        <section className="px-6 py-14 md:py-24 bg-gradient-to-b from-brand-cream to-background">
          <div className="max-w-5xl mx-auto space-y-4 md:space-y-10">
            <SectionHead eyebrow="Qué incluye" title="Lo que recibes" />
            <div className="grid md:grid-cols-2 gap-3 md:gap-6">
              {RECIBES.map((c) => (
                <motion.div key={c.title} {...view} variants={cascade(0.09)} className={`relative ${c.wide ? "md:col-span-2" : ""}`}>
                  <DrawnBorder />
                  <div className="px-7 py-2 md:p-9 space-y-4 md:space-y-6">
                    <motion.h3 variants={rise} className="text-foreground">{c.title}</motion.h3>
                    <Bullets items={c.items} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 7) Quién te acompaña */}
        <section className="px-6 py-14 md:py-24 bg-gradient-to-b from-background to-brand-cream">
          <div className="max-w-5xl mx-auto grid min-[860px]:grid-cols-[2fr_3fr] gap-6 md:gap-14 items-start">
            <motion.div {...view} variants={rise} className="w-full max-w-[340px] min-[860px]:max-w-none mx-auto aspect-square min-[860px]:aspect-[4/5] overflow-hidden min-[860px]:sticky min-[860px]:top-28">
              <img src={fransuryAcompana} alt="Fransury González" loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: "50% 20%" }} />
            </motion.div>
            <div className="space-y-4 md:space-y-6">
              <SectionHead center={false} eyebrow="Quién te acompaña" title="Fransury González" />
              <motion.div {...view} variants={cascade(0.1)} className="space-y-4 md:space-y-6">
                <motion.p variants={rise} className="text-muted-foreground font-light">
                  Soy Fransury, aunque quienes me conocen me dicen Sury. Soy psicóloga y maestra de Kundalini Yoga. En este curso yo misma te guío en cada encuentro.
                </motion.p>
                <motion.ul variants={rise} className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-y border-border py-6">
                  {CIFRAS.map((c) => (
                    <li key={c.label}>
                      <span className="block font-serif text-4xl leading-none text-brand-mauve"><CountUp to={c.value} prefix="+" /></span>
                      <span className="block mt-2 text-sm text-foreground leading-snug">{c.label}</span>
                    </li>
                  ))}
                </motion.ul>
                <Bullets items={FORMACION.map((text) => ({ text }))} />
                <motion.div variants={rise}><Link to="/quien-soy" className={BTN_OUTLINE}>Conoce mi historia</Link></motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 8) Inversión, sobre ciruela */}
        <Fade className="from-brand-cream to-brand-ink" />
        <section id={INSCRIPCION_ID} className="scroll-mt-24 px-6 py-14 md:py-24 bg-brand-ink text-primary-foreground">
          <div className="max-w-4xl mx-auto space-y-4 md:space-y-10">
            <SectionHead light eyebrow="Tu inversión" title="Cómo inscribirte"
              sub={<>Elige cómo pagar. El botón te muestra el valor en tu moneda local. Si prefieres probar antes, hay una <Link to="/clase-gratuita" className={`${LINK} focus-visible:ring-offset-brand-ink`}>clase gratuita</Link>.</>} />
            <motion.div {...view} variants={cascade(0.12)} className="grid md:grid-cols-2 gap-3 md:gap-6 items-stretch">
              <motion.div variants={rise} className="bg-background text-foreground px-7 py-2 md:p-9 flex flex-col text-center">
                <h3 className="md:mt-8">Pagar por módulo</h3>
                <span aria-hidden="true" className="block mx-auto w-10 h-px bg-brand-gold my-3 md:my-5" />
                <Price value={PRECIO_MODULO} />
                <p className="mt-4 text-sm text-muted-foreground md:min-h-[5.5rem]">Pagas un módulo cada vez, uno cada dos meses</p>
                <div className="mt-4 md:mt-6 flex-grow"><Bullets items={PLAN_MODULO.map((text) => ({ text }))} /></div>
                <a href={BOLD_MODULO} target="_blank" rel="noopener noreferrer" className={`${BTN_OUTLINE} mt-4 md:mt-8 w-full`}>Inscribirme por módulo</a>
              </motion.div>
              <motion.div variants={rise} className="bg-brand-mauve text-primary-foreground border border-brand-gold px-7 py-2 md:p-9 flex flex-col text-center">
                <p className="mx-auto mb-4 border border-brand-gold bg-background text-brand-ink px-3 py-1 text-[10px] tracking-[0.28em] uppercase">Recomendado</p>
                <h3>Pagar los 6 módulos juntos</h3>
                <span aria-hidden="true" className="block mx-auto w-10 h-px bg-brand-gold my-3 md:my-5" />
                <Price value={PRECIO_ANUAL} />
                <p className="mt-4 text-sm md:min-h-[5.5rem]">
                  <del className="block"><span className="sr-only">Antes </span>{miles(PRECIO_SIN_DESCUENTO)} USD</del>
                  <span className="block mt-1">
                    <strong className="relative inline-block pb-1.5 font-semibold">
                      Ahorras {AHORRO} USD ({AHORRO_PORCENTAJE} %)
                      <motion.span aria-hidden="true" variants={drawX} className="absolute inset-x-0 bottom-0 h-px bg-brand-gold origin-left" />
                    </strong>
                  </span>
                </p>
                <div className="mt-4 md:mt-6 flex-grow"><Bullets light items={PLAN_ANUAL.map((text) => ({ text }))} /></div>
                <a href={BOLD_ANUAL} target="_blank" rel="noopener noreferrer" className={`${BTN_LIGHT} mt-4 md:mt-8 w-full focus-visible:ring-offset-brand-mauve`}>Inscribirme a los 6 módulos</a>
              </motion.div>
            </motion.div>
            <p className="text-center text-sm max-w-2xl mx-auto">
              <strong className="font-semibold">Cupos limitados.</strong> Una vez adquirido, no hay devoluciones. Si por fuerza mayor demostrable no puedes participar, tu lugar puede transferirse a otra persona o aplazarse con aprobación del equipo.{" "}
              <Link to="/terminos-y-condiciones" className={`${LINK} focus-visible:ring-offset-brand-ink`}>Ver términos y condiciones</Link>
            </p>
          </div>
        </section>
        <Fade className="from-brand-ink to-background" />

        {/* 9) Preguntas frecuentes */}
        <section className="px-6 py-14 md:py-24">
          <div className="max-w-3xl mx-auto space-y-4 md:space-y-8">
            <SectionHead eyebrow="Preguntas frecuentes" title="Antes de inscribirte" />
            <Accordion type="single" collapsible defaultValue="faq-0" className="w-full">
              {FAQS.map((item, i) => (
                <AccordionItem key={item.q} value={`faq-${i}`} className="border-border">
                  <AccordionTrigger className="min-h-[44px] py-4 gap-4 text-left font-serif text-lg text-foreground hover:no-underline">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-base leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* 10) Cierre */}
        <Fade className="from-background to-brand-ink" />
        <section className="px-6 py-14 md:py-24 bg-brand-ink text-primary-foreground text-center">
          <motion.div {...view} variants={cascade(0.1)} className="max-w-2xl mx-auto space-y-4 md:space-y-6">
            <motion.h2 variants={rise} className="text-primary-foreground">¿Te quedó alguna duda?</motion.h2>
            <motion.p variants={rise} className="font-light">Escríbeme por WhatsApp y te respondo personalmente.</motion.p>
            <motion.div variants={rise} className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={BTN_LIGHT}>Escríbeme por WhatsApp</a>
              <Link to="/clase-gratuita" className={BTN_LIGHT_OUTLINE}>Probar una clase gratis</Link>
            </motion.div>
          </motion.div>
        </section>
      </main>

      <SiteFooter palette={palette} />

      {/* 11) Barra fija inferior, solo móvil y solo después de salir del hero */}
      <div data-testid="curso-barra-fija" aria-hidden={!pastHero}
        className={`min-[860px]:hidden fixed inset-x-0 bottom-0 z-40 bg-background border-t border-border px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-3 transition-[transform,visibility] duration-500 ease-out motion-reduce:transition-none ${pastHero ? "translate-y-0 visible" : "translate-y-full invisible"}`}>
        <p className="min-w-0 text-sm text-foreground !leading-snug">
          <strong className="block font-semibold">Curso de iniciación</strong>
          <span className="block text-xs text-muted-foreground">desde {PRECIO_MODULO} USD por módulo</span>
        </p>
        <a href={`#${INSCRIPCION_ID}`} onClick={goInscripcion} className={`${BTN_DARK} shrink-0 !px-3 !tracking-[0.12em]`}>Quiero inscribirme</a>
      </div>

      <div className={`curso-chat ${pastHero ? "curso-chat-raised" : ""}`}><AiChatWidget pageSlug="curso-iniciacion-yoga" /></div>
    </div>
  );
};

export default CursoIniciacionYoga;
