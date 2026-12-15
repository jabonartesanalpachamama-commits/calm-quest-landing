import type React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import AiChatWidget from "@/components/AiChatWidget";
import Header from "@/components/Header";
import Seo from "@/components/Seo";
import SiteFooter from "@/components/SiteFooter";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { getWhatsAppUrl } from "@/lib/utils";
import { useVisualSettings } from "@/hooks/useVisualSettings";
import fransuryYogaCursoWide from "@/assets/fransury-yoga-curso-wide.webp";
import fransuryAcompana from "@/assets/fransury-acompana.webp";
import { RevealImage } from "@/components/landing/ScrollReveal";
import { fadeUp, inView, REDUCED_MOTION, RevealTitle } from "@/components/landing";

/**
 * Datos por confirmar (fecha de inicio, duración de cada encuentro, tres preguntas frecuentes y el detalle del módulo 1).
 * false: se ocultan. true: se muestran con la palabra «Próximamente».
 */
const MOSTRAR_PROXIMAMENTE: boolean = false;
const PROXIMAMENTE = "Próximamente";

const HERO_IMAGE = fransuryYogaCursoWide;
const WA_URL = getWhatsAppUrl("Hola Fransury, quiero información para inscribirme al Curso de Iniciación al Yoga.");
const BOLD_MODULO = "https://checkout.bold.co/payment/LNK_FGBEX3L6X9";
const BOLD_ANUAL = "https://checkout.bold.co/payment/LNK_XB1KU5ZXEA";
const INSCRIPCION_ID = "curso-inscripcion";

type Pendiente<T> = T & { porConfirmar?: boolean };
const visibles = <T,>(items: Pendiente<T>[]) => items.filter((i) => MOSTRAR_PROXIMAMENTE || !i.porConfirmar);

const DATOS = visibles([
  { label: "Inicio", value: PROXIMAMENTE, porConfirmar: true },
  { label: "Cada encuentro", value: PROXIMAMENTE, porConfirmar: true },
  { label: "Ritmo", value: "Un módulo nuevo cada 2 meses" },
  { label: "Grupo", value: "Grupo limitado, en vivo por internet" },
]);

const BENEFICIOS = [
  { title: "Práctica en vivo conmigo", text: "en un grupo pequeño, por internet." },
  { title: "Cada ejercicio explicado", text: "qué hacemos, cómo se hace y para qué sirve." },
  { title: "Material para practicar en casa", text: "PDF, audios guiados y una bitácora." },
];

const MODULES: { num: string; title: string; desc: string; detail?: string }[] = [
  { num: "01", title: "Fundamentos y despertar de la conciencia", desc: "Qué es el Kundalini Yoga y por qué lo practican hoy tantas personas.", detail: MOSTRAR_PROXIMAMENTE ? `Detalle del módulo: ${PROXIMAMENTE}` : undefined },
  { num: "02", title: "Las herramientas del Kundalini Yoga", desc: "Los ejercicios, las respiraciones y las meditaciones del Kundalini Yoga, y cómo se hacen." },
  { num: "03", title: "Anatomía yóguica y desarrollo humano", desc: "Cómo describe el yoga el cuerpo humano: la anatomía yóguica." },
  { num: "04", title: "La mente, las emociones y la transformación interna", desc: "Qué le pasa a la mente y a las emociones cuando practicas, y cómo trabajar con ellas." },
  { num: "05", title: "Relaciones, propósito y estilo de vida consciente", desc: "Cómo aplicar el yoga en tus relaciones, en tus decisiones y en tu rutina diaria." },
  { num: "06", title: "Integración, liderazgo interior y camino espiritual", desc: "Repasamos los módulos anteriores y armamos una rutina para ti que puedas seguir en casa." },
];

const RECIBES: { title: string; items: { text: string; note?: string }[] }[] = [
  {
    title: "En cada encuentro",
    items: [
      { text: "Explicación de lo que vamos a hacer y para qué" },
      { text: "Práctica de Kundalini Yoga en vivo" },
      { text: "Respiración, movimiento, mantras y meditación", note: "Los kriyas son secuencias de ejercicios con respiración." },
      { text: "Un momento para conversar lo que viviste en la práctica" },
    ],
  },
  {
    title: "Para practicar entre un módulo y otro",
    items: [
      { text: "PDF de apoyo temático" },
      { text: "Audio guiado de meditación o pranayama", note: "El pranayama son ejercicios de respiración." },
      { text: "Una práctica diaria de 21 o 40 días" },
      { text: "Una bitácora para anotar cómo te va" },
      { text: "Grupo de acompañamiento (opcional)" },
    ],
  },
];

const CIFRAS = [
  { value: "+20", label: "años de autoconocimiento" },
  { value: "+7", label: "años acompañando procesos terapéuticos" },
  { value: "+8", label: "años de meditación diaria" },
];

const FORMACION = [
  "Profesorado de Kundalini Yoga, Happy Yoga Colombia, avalado por KRY International (2021)",
  "Psicóloga, Universidad Cooperativa de Colombia (2009)",
  "Terapeuta Transpersonal de Pareja (2024)",
];

const PARA_TI = [
  { title: "Nunca has hecho yoga", desc: "Empezamos desde lo básico y te explico cada ejercicio antes de hacerlo." },
  { title: "Ya practicas y quieres entender más", desc: "Vemos con más detalle la filosofía, la anatomía yóguica y las técnicas del Kundalini Yoga." },
  { title: "Quieres aprender en grupo", desc: "Es un grupo limitado por clase, con una maestra que te guía y te responde tus preguntas." },
];

const PLAN_MODULO = ["Los encuentros en vivo del módulo", "PDF de apoyo del módulo", "Audio guiado de meditación o pranayama", "Prácticas sugeridas entre encuentros"];
const PLAN_ANUAL = ["Tu lugar asegurado en los 6 módulos", "Todo el material de apoyo", "Prácticas diarias de 21 o 40 días", "Pago único para los 6 módulos"];

const FAQS = visibles([
  { q: "¿Y si nunca he hecho yoga?", a: "Sí puedes inscribirte. El curso empieza desde lo básico y está pensado tanto para quien comienza como para quien ya practica." },
  { q: "¿Puedo tomar solo un módulo?", a: "Sí. Cada módulo se toma por separado y cuesta 220 USD. Si quieres los seis, pagas 990 USD en total." },
  { q: "¿Puedo empezar por cualquier módulo?", a: PROXIMAMENTE, porConfirmar: true },
  { q: "¿Cuándo empieza y cuánto dura cada encuentro?", a: PROXIMAMENTE, porConfirmar: true },
  { q: "¿Y si no puedo conectarme a un encuentro?", a: PROXIMAMENTE, porConfirmar: true },
  { q: "¿Cómo pago desde mi país?", a: "El botón de pago convierte automáticamente el valor a tu moneda local." },
  { q: "¿Me devuelven el dinero si no puedo seguir?", a: "Una vez adquirido el programa no hay devoluciones. Si por fuerza mayor demostrable no puedes participar, tu lugar puede pasar a otra persona o aplazarse, con aprobación del equipo. Está en los términos y condiciones." },
]);

const JSONLD = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Curso de Iniciación al Yoga",
    description: "Curso de iniciación al Kundalini Yoga: 6 módulos en un año con encuentros bimensuales, 100% virtual.",
    provider: { "@type": "Person", name: "Fransury González" },
    offers: [
      { "@type": "Offer", name: "Pago por módulo", price: "220", priceCurrency: "USD" },
      { "@type": "Offer", name: "Anualidad", price: "990", priceCurrency: "USD" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

const stagger = (s = 0.08) => ({ show: { transition: { staggerChildren: s } } });

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold focus-visible:ring-offset-2";
const BTN = `inline-flex items-center justify-center min-h-[48px] px-6 py-3 text-center text-[11px] tracking-[0.24em] uppercase border transition-colors duration-500 ${FOCUS}`;
const BTN_DARK = `${BTN} border-brand-ink bg-brand-ink text-primary-foreground hover:bg-transparent hover:text-brand-ink`;
const BTN_OUTLINE = `${BTN} border-brand-ink text-brand-ink hover:bg-brand-ink hover:text-primary-foreground`;
const BTN_LIGHT = `${BTN} border-primary-foreground bg-primary-foreground text-brand-ink hover:bg-transparent hover:text-primary-foreground focus-visible:ring-offset-brand-ink`;
const BTN_LIGHT_OUTLINE = `${BTN} border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-brand-ink focus-visible:ring-offset-brand-ink`;
const EYEBROW = "block text-[11px] tracking-[0.3em] uppercase text-brand-mauve";
const LINK = `underline underline-offset-4 decoration-brand-gold hover:text-brand-mauve ${FOCUS}`;

const SectionHead = ({ eyebrow, title, sub, center = true }: { eyebrow: string; title: string; sub?: React.ReactNode; center?: boolean }) => (
  <div className={`space-y-4 ${center ? "text-center max-w-3xl mx-auto" : ""}`}>
    <span className={EYEBROW}>{eyebrow}</span>
    <RevealTitle text={title} className="text-foreground" />
    {sub && <p className="text-muted-foreground font-light">{sub}</p>}
  </div>
);

const Bullets = ({ items, light = false }: { items: { text: string; note?: string }[]; light?: boolean }) => (
  <ul className="space-y-4">
    {items.map(({ text, note }) => (
      <li key={text} className="flex items-start gap-3 text-left text-[15px] leading-relaxed">
        <span aria-hidden="true" className="mt-[0.6em] w-1.5 h-1.5 shrink-0 bg-brand-gold" />
        <span>
          {text}
          {note && <span className={`block mt-1 text-xs ${light ? "text-primary-foreground/90" : "text-muted-foreground"}`}>{note}</span>}
        </span>
      </li>
    ))}
  </ul>
);

/** Línea de tiempo de módulos. Solo los módulos con detalle aprobado se abren y cierran. */
const ModulesTimeline = () => {
  const [open, setOpen] = useState<string | null>("01");
  return (
    <motion.ol {...inView} variants={stagger()} className="relative max-w-3xl mx-auto">
      <span aria-hidden="true" className="absolute left-[5px] top-3 bottom-3 w-px bg-brand-gold/60" />
      {MODULES.map((m) => {
        const isOpen = open === m.num;
        const heading = (
          <>
            <span className="block text-[11px] tracking-[0.3em] text-brand-mauve">{m.num}</span>
            <span className="block mt-2 text-foreground">{m.title}</span>
          </>
        );
        return (
          <motion.li key={m.num} variants={fadeUp} className="relative pl-9 md:pl-12 py-6 border-b border-border last:border-b-0">
            <span aria-hidden="true" className="absolute left-0 top-[1.9rem] w-[11px] h-[11px] rounded-full bg-background border border-brand-gold" />
            {m.detail ? (
              <>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`modulo-${m.num}`} onClick={() => setOpen(isOpen ? null : m.num)}
                    className={`w-full flex items-start justify-between gap-4 text-left uppercase font-light tracking-[inherit] min-h-[44px] ${FOCUS}`}>
                    <span>{heading}</span>
                    <span className="mt-1 shrink-0 w-9 h-9 grid place-items-center border border-brand-ink text-brand-ink">
                      {isOpen ? <Minus aria-hidden="true" className="w-4 h-4" /> : <Plus aria-hidden="true" className="w-4 h-4" />}
                      <span className="sr-only">{isOpen ? "Cerrar" : "Abrir"}</span>
                    </span>
                  </button>
                </h3>
                <p className="mt-3 text-muted-foreground font-light">{m.desc}</p>
                <div id={`modulo-${m.num}`} hidden={!isOpen} className="mt-3 text-sm text-foreground">{m.detail}</div>
              </>
            ) : (
              <>
                <h3>{heading}</h3>
                <p className="mt-3 text-muted-foreground font-light">{m.desc}</p>
              </>
            )}
          </motion.li>
        );
      })}
    </motion.ol>
  );
};

const CursoIniciacionYoga = () => {
  const { settings, palette } = useVisualSettings();

  const goInscripcion = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(INSCRIPCION_ID)?.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
  };

  return (
    <div className={`min-h-screen ${palette.background} ${palette.foreground} relative flex flex-col overflow-x-clip pb-[calc(5rem+env(safe-area-inset-bottom))] min-[860px]:pb-0`}>
      <Seo
        title="Curso de Iniciación al Yoga online | SantoSha"
        description="Curso de iniciación al Kundalini Yoga con Fransury González: 6 módulos en un año con encuentros bimensuales, 100% virtual."
        path="/curso-iniciacion-yoga"
        jsonLd={JSONLD}
      />
      {/* El botón del asistente sube en móvil para no quedar encima de la barra fija de esta página. */}
      <style>{`@media (max-width: 859px) {
        .curso-chat .bottom-5 { bottom: calc(5.75rem + env(safe-area-inset-bottom)) !important; }
        .curso-chat .bottom-24, .curso-chat [class*="bottom-[5.5rem]"] { bottom: calc(10rem + env(safe-area-inset-bottom)) !important; }
      }`}</style>
      <Header palette={palette} brandName={settings?.brandName} />

      <main className="flex-grow">
        {/* 1) Hero */}
        <section className="relative overflow-hidden flex flex-col bg-brand-ink xl:block xl:h-[clamp(560px,56.25vw,860px)]">
          {/* Foto horizontal completa (1672×941): bloque 16:9 arriba en móvil; fondo de toda la sección en escritorio. */}
          <div className="relative w-full aspect-[16/9] xl:absolute xl:inset-0 xl:aspect-auto">
            <RevealImage src={HERO_IMAGE} alt="Fransury González practicando yoga con bloques sobre un tapete de corcho" eager
              className="absolute inset-0" imgClassName="object-cover object-center !transform-none" />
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
          <motion.div initial={REDUCED_MOTION ? false : "hidden"} animate="show" variants={stagger(0.1)}
            className="relative w-full max-w-6xl mx-auto px-6 pt-6 pb-8 xl:mx-0 xl:max-w-none xl:px-[4vw] xl:pt-[2.6vw] xl:pb-0 text-primary-foreground">
            <div className="max-w-xl xl:max-w-[37vw] space-y-3.5 xl:space-y-[1vw]">
              <motion.span variants={fadeUp} className="block text-[11px] tracking-[0.3em] uppercase">Curso en vivo · 100 % virtual</motion.span>
              <RevealTitle as="h1" text="Curso de iniciación al yoga" className="text-primary-foreground xl:!text-[clamp(38px,3vw,52px)] xl:!leading-[1.15]" />
              <motion.p variants={fadeUp} className="text-lg font-light">
                Aprende yoga y meditación paso a paso, en vivo, en una comunidad cercana y conmigo como tu maestra.
              </motion.p>
              <motion.div variants={fadeUp} className="space-y-1 text-sm">
                <p>6 módulos · Grupo limitado por clase · 100 % virtual</p>
                <p>Puedes pagar por módulo o anualidad.</p>
              </motion.div>
              <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3 pt-2 xl:pt-0 xl:whitespace-nowrap xl:[&>a]:px-4">
                <a href={`#${INSCRIPCION_ID}`} onClick={goInscripcion} className={BTN_LIGHT}>Quiero inscribirme</a>
                <Link to="/clase-gratuita" className={BTN_LIGHT_OUTLINE}>Probar una clase gratis</Link>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* 2) Franja de datos */}
        <section aria-label="Datos del curso" className="bg-brand-cream border-y border-border px-6">
          <dl className="max-w-6xl mx-auto flex flex-wrap justify-center">
            {DATOS.map((d) => (
              <div key={d.label} className="w-full sm:w-1/2 lg:w-1/4 px-4 py-7 text-center">
                <dt className={EYEBROW}>{d.label}</dt>
                <dd className="mt-2 text-[15px] text-foreground">{d.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 3) Intro */}
        <section className="px-6 py-16 md:py-24">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="space-y-6">
              <SectionHead center={false} eyebrow="Para quien quiere empezar" title="Aprende yoga desde cero y con acompañamiento semi personalizado" />
              <motion.div {...inView} variants={fadeUp} className="border-l border-brand-gold pl-5 space-y-1 text-lg text-foreground">
                <p>«Quiero hacer yoga, pero no sé por dónde empezar.»</p>
                <p>«Empiezo y a la semana lo dejo.»</p>
              </motion.div>
              <motion.p {...inView} variants={fadeUp} className="text-muted-foreground font-light">
                Este curso tiene 6 módulos y los puedes tomar por separado. Hay un módulo nuevo cada dos meses, con práctica en vivo conmigo y material para que practiques en casa entre un encuentro y otro.
              </motion.p>
            </div>
            <motion.ol {...inView} variants={stagger(0.1)} className="border-t border-border">
              {BENEFICIOS.map((b, i) => (
                <motion.li key={b.title} variants={fadeUp} className="flex items-start gap-5 py-6 border-b border-border">
                  <span aria-hidden="true" className="font-serif text-4xl leading-none text-brand-gold w-8 shrink-0">{i + 1}</span>
                  <p className="text-foreground"><strong className="font-semibold">{b.title}</strong> — {b.text}</p>
                </motion.li>
              ))}
            </motion.ol>
          </div>
        </section>

        {/* 4) Módulos */}
        <section className="px-6 py-16 md:py-24 bg-brand-cream">
          <div className="max-w-6xl mx-auto space-y-10">
            <SectionHead eyebrow="El recorrido" title="Los 6 módulos del curso"
              sub="Cada módulo se toma por separado. Sale uno nuevo cada dos meses. Toca cada uno para ver qué trabajamos." />
            <ModulesTimeline />
          </div>
        </section>

        {/* 5) Lo que recibes */}
        <section className="px-6 py-16 md:py-24">
          <div className="max-w-5xl mx-auto space-y-10">
            <SectionHead eyebrow="Qué incluye" title="Lo que recibes" />
            <motion.div {...inView} variants={stagger(0.1)} className="grid md:grid-cols-2 gap-6">
              {RECIBES.map((c) => (
                <motion.div key={c.title} variants={fadeUp} className="border border-brand-mauve/40 p-7 md:p-9 space-y-6">
                  <h3 className="text-foreground">{c.title}</h3>
                  <Bullets items={c.items} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* 6) Quién te acompaña */}
        <section className="px-6 py-16 md:py-24 bg-brand-cream">
          <div className="max-w-5xl mx-auto grid min-[860px]:grid-cols-[2fr_3fr] gap-10 md:gap-14 items-center">
            <motion.div {...inView} variants={fadeUp} className="w-full max-w-[340px] min-[860px]:max-w-none mx-auto aspect-square min-[860px]:aspect-[4/5] overflow-hidden">
              <img src={fransuryAcompana} alt="Fransury González" loading="lazy" className="w-full h-full object-cover" style={{ objectPosition: "50% 20%" }} />
            </motion.div>
            <div className="space-y-6">
              <SectionHead center={false} eyebrow="Quién te acompaña" title="Fransury González" />
              <p className="text-muted-foreground font-light">
                Soy Fransury, aunque quienes me conocen me dicen Sury. Soy psicóloga y maestra de Kundalini Yoga. En este curso yo misma te guío en cada encuentro.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-y border-border py-6">
                {CIFRAS.map((c) => (
                  <li key={c.label}>
                    <span className="block font-serif text-4xl leading-none text-brand-mauve">{c.value}</span>
                    <span className="block mt-2 text-sm text-foreground leading-snug">{c.label}</span>
                  </li>
                ))}
              </ul>
              <Bullets items={FORMACION.map((text) => ({ text }))} />
              <Link to="/quien-soy" className={BTN_OUTLINE}>Conoce mi historia</Link>
            </div>
          </div>
        </section>

        {/* 7) ¿Es este curso para ti? */}
        <section className="px-6 py-16 md:py-24">
          <div className="max-w-6xl mx-auto space-y-10">
            <SectionHead eyebrow="Para quién es" title="¿Es este curso para ti?" sub="Si empiezas o ya practicas, hay un lugar para ti." />
            <motion.ul {...inView} variants={stagger(0.1)} className="grid md:grid-cols-3 gap-6">
              {PARA_TI.map((p) => (
                <motion.li key={p.title} variants={fadeUp} className="border border-brand-mauve/40 p-7 space-y-4">
                  <h3 className="text-foreground">{p.title}</h3>
                  <span aria-hidden="true" className="block w-10 h-px bg-brand-gold" />
                  <p className="text-muted-foreground font-light">{p.desc}</p>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </section>

        {/* 8) Cómo inscribirte */}
        <section id={INSCRIPCION_ID} className="scroll-mt-24 px-6 py-16 md:py-24 bg-brand-cream">
          <div className="max-w-4xl mx-auto space-y-10">
            <SectionHead eyebrow="Tu inversión" title="Cómo inscribirte"
              sub={<>Elige cómo pagar. El botón te muestra el valor en tu moneda local. Si prefieres probar antes, hay una <Link to="/clase-gratuita" className={LINK}>clase gratuita</Link>.</>} />
            <motion.div {...inView} variants={stagger(0.1)} className="grid md:grid-cols-2 gap-6 items-stretch">
              <motion.div variants={fadeUp} className="bg-card border border-brand-mauve/40 p-7 md:p-9 flex flex-col text-center">
                <h3 className="text-foreground md:mt-8">Pagar por módulo</h3>
                <span aria-hidden="true" className="block mx-auto w-10 h-px bg-brand-gold my-5" />
                <p className="flex items-baseline justify-center gap-2 text-foreground">
                  <span className="font-serif text-5xl">220</span><span className="text-xs tracking-[0.2em]">USD</span>
                </p>
                <p className="mt-4 text-sm text-muted-foreground md:min-h-[5.5rem]">Pagas un módulo cada vez, uno cada dos meses</p>
                <div className="mt-6 flex-grow text-foreground"><Bullets items={PLAN_MODULO.map((text) => ({ text }))} /></div>
                <a href={BOLD_MODULO} target="_blank" rel="noopener noreferrer" className={`${BTN_OUTLINE} mt-8 w-full`}>Inscribirme por módulo</a>
              </motion.div>
              <motion.div variants={fadeUp} className="bg-brand-mauve text-primary-foreground p-7 md:p-9 flex flex-col text-center">
                <p className="mx-auto mb-4 border border-brand-gold bg-background text-brand-ink px-3 py-1 text-[10px] tracking-[0.28em] uppercase">Recomendado</p>
                <h3>Pagar los 6 módulos juntos</h3>
                <span aria-hidden="true" className="block mx-auto w-10 h-px bg-brand-gold my-5" />
                <p className="flex items-baseline justify-center gap-2">
                  <span className="font-serif text-5xl">990</span><span className="text-xs tracking-[0.2em]">USD</span>
                </p>
                <p className="mt-4 text-sm md:min-h-[5.5rem]">
                  <del className="block"><span className="sr-only">Antes </span>1.320 USD</del>
                  <strong className="block font-semibold">Ahorras 330 USD (25 %)</strong>
                </p>
                <div className="mt-6 flex-grow"><Bullets light items={PLAN_ANUAL.map((text) => ({ text }))} /></div>
                <a href={BOLD_ANUAL} target="_blank" rel="noopener noreferrer" className={`${BTN_LIGHT} mt-8 w-full`}>Inscribirme a los 6 módulos</a>
              </motion.div>
            </motion.div>
            <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto">
              <strong className="font-semibold text-foreground">Cupos limitados.</strong> Una vez adquirido, no hay devoluciones. Si por fuerza mayor demostrable no puedes participar, tu lugar puede transferirse a otra persona o aplazarse con aprobación del equipo.{" "}
              <Link to="/terminos-y-condiciones" className={`${LINK} text-foreground`}>Ver términos y condiciones</Link>
            </p>
          </div>
        </section>

        {/* 9) Preguntas frecuentes */}
        <section className="px-6 py-16 md:py-24">
          <div className="max-w-3xl mx-auto space-y-8">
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
        <section className="px-6 py-16 md:py-24 bg-brand-ink text-primary-foreground text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <RevealTitle text="¿Te quedó alguna duda?" className="text-primary-foreground" />
            <p className="font-light">Escríbeme por WhatsApp y te respondo personalmente.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <a href={WA_URL} target="_blank" rel="noopener noreferrer" className={BTN_LIGHT}>Escríbeme por WhatsApp</a>
              <Link to="/clase-gratuita" className={BTN_LIGHT_OUTLINE}>Probar una clase gratis</Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter palette={palette} />

      {/* 11) Barra fija inferior, solo móvil */}
      <div className="min-[860px]:hidden fixed inset-x-0 bottom-0 z-40 bg-background border-t border-border px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] flex items-center justify-between gap-3">
        <p className="min-w-0 text-sm text-foreground !leading-snug">
          <strong className="block font-semibold">Curso de iniciación</strong>
          <span className="block text-xs text-muted-foreground">desde 220 USD por módulo</span>
        </p>
        <a href={`#${INSCRIPCION_ID}`} onClick={goInscripcion} className={`${BTN_DARK} shrink-0 !px-3 !tracking-[0.12em]`}>Quiero inscribirme</a>
      </div>

      <div className="curso-chat"><AiChatWidget pageSlug="curso-iniciacion-yoga" /></div>
    </div>
  );
};

export default CursoIniciacionYoga;
