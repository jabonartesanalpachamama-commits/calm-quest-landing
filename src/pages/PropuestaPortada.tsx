import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NAV_LEFT, NAV_RIGHT } from '@/components/Header';
import SiteFooter from '@/components/SiteFooter';
import Seo from '@/components/Seo';
import { useVisualSettings } from '@/hooks/useVisualSettings';
import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { getWhatsAppUrl } from '@/lib/utils';
import logo from '@/assets/santosha-logo-blanco.png';
import desktopPhoto from '@/assets/fransury-almohada-1920.webp.asset.json';
import mobilePhoto from '@/assets/fransury-almohada-900.webp.asset.json';
import { HomeSections } from './PortalHome';
import './propuesta-portada.css';

const words = [['Un', 'lugar', 'para'], ['volver', 'a', 'ti.']];
const links = [...NAV_LEFT, ...NAV_RIGHT];
const MOBILE_MEDIA = '(max-width: 767px)';
const WA = getWhatsAppUrl('Hola Fransury, quiero información para agendar una sesión.');
export default function PropuestaPortada() {
  useSmoothScroll();
  const reduce = useReducedMotion();
  const { palette } = useVisualSettings();
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  useLayoutEffect(() => {
    const made = [[mobilePhoto.url, MOBILE_MEDIA], [desktopPhoto.url, '(min-width: 768px)']].map(([href, media]) => {
      const link = document.createElement('link');
      Object.assign(link, { rel: 'preload', as: 'image', href, media });
      link.setAttribute('imagesrcset', `${href} ${href === mobilePhoto.url ? 900 : 1920}w`); link.setAttribute('imagesizes', '100vw'); link.setAttribute('fetchpriority', 'high');
      document.head.appendChild(link); return link;
    });
    return () => made.forEach(link => link.remove());
  }, []);
  useEffect(() => {
    let done = false; const go = () => { if (!done) { done = true; setReady(true); } };
    const timer = window.setTimeout(go, 2500);
    const img = imgRef.current;
    if (img) { const decode = () => img.decode().then(go, go); if (img.complete && img.naturalWidth) decode(); else img.addEventListener('load', decode, { once: true }); }
    return () => window.clearTimeout(timer);
  }, []);
  useEffect(() => {
    const update = () => { const hero = heroRef.current, header = headerRef.current; if (hero && header) setLight(hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().height); };
    update(); window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', close); };
  }, [open]);
  const entry = (y: number, duration: number, delay = 0) => ({ initial: reduce ? false as const : { opacity: 0, y }, animate: ready || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }, transition: { duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: 'easeOut' as const } });
  return <div className="propuesta-portada">
    <Seo title="Propuesta de portada | SantoSha" description="Un lugar para volver a ti. Propuesta de portada de SantoSha con Fransury González." path="/propuesta-portada" robots="noindex, nofollow" />
    <motion.header ref={headerRef} {...entry(-12, .8, 1.6)} className={`proposal-header ${light || open ? 'is-light' : ''}`}>
      <div className="proposal-nav">
        <Link to="/" aria-label="SantoSha"><div className="proposal-logo" style={{ maskImage: `url(${logo})`, WebkitMaskImage: `url(${logo})` }} /></Link>
        <nav aria-label="Principal">{links.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}<a href={WA} target="_blank" rel="noopener noreferrer">Escríbeme</a></nav>
        <Button variant="ghost" size="icon" className="proposal-menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="proposal-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="proposal-menu" className="proposal-mobile-menu" aria-label="Principal móvil">{links.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>)}<a href={WA} target="_blank" rel="noopener noreferrer">Escríbeme</a></nav>}
    </motion.header>
    <main>
      <section ref={heroRef} className="proposal-hero" aria-labelledby="proposal-title">
        <picture><source media={MOBILE_MEDIA} srcSet={`${mobilePhoto.url} 900w`} sizes="100vw" width={900} height={600} /><motion.img ref={imgRef} {...entry(-20, .9)} src={desktopPhoto.url} srcSet={`${desktopPhoto.url} 1920w`} sizes="100vw" loading="eager" decoding="async" width={1920} height={1280} fetchPriority="high" alt="Fransury González recostada sobre una almohada, sonriendo" className="proposal-photo" /></picture>
        <div className="proposal-shade" />
        <div className="proposal-copy">
          <h1 id="proposal-title" className="proposal-title" aria-label="Un lugar para volver a ti.">{words.map((line, row) => <span key={row} className="block" aria-hidden="true">{line.map((word, index) => <span key={word}>{index > 0 && ' '}<motion.span className="proposal-word" initial={reduce ? false : { opacity: 0, y: 10, filter: 'blur(10px)' }} animate={ready || reduce ? { opacity: 1, y: 0, filter: 'blur(0px)' } : { opacity: 0, y: 10, filter: 'blur(10px)' }} transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : .1 + (row * 3 + index) * .05, ease: 'easeOut' }}>{word}</motion.span></span>)}</span>)}</h1>
          <motion.p {...entry(20, 3, .2)} className="proposal-subtitle">Te acompaño a sanar experiencias difíciles y a soltar el peso que llevas en silencio. A tu ritmo, en línea, desde donde estés.</motion.p>
        </div>
      </section>
      <HomeSections />
    </main>
    <SiteFooter palette={palette} />
  </div>;
}
