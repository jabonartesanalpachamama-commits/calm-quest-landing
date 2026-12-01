import { useEffect, useState } from 'react';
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
export default function PropuestaPortada() {
  useSmoothScroll();
  const reduce = useReducedMotion();
  const { palette } = useVisualSettings();
  const [light, setLight] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const update = () => setLight(window.scrollY >= (document.querySelector('.proposal-hero')?.clientHeight ?? window.innerHeight) - 52);
    update(); window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', close); };
  }, [open]);
  const entry = (y: number, duration: number, delay = 0) => ({ initial: reduce ? false as const : { opacity: 0, y }, animate: { opacity: 1, y: 0 }, transition: { duration: reduce ? 0 : duration, delay: reduce ? 0 : delay, ease: 'easeOut' as const } });
  return <div className="propuesta-portada">
    <Seo title="Propuesta de portada | SantoSha" description="Un lugar para volver a ti. Propuesta de portada de SantoSha con Fransury González." path="/propuesta-portada" robots="noindex, nofollow" />
    <motion.header {...entry(40, .8, 1.6)} className={`proposal-header ${light || open ? 'is-light' : ''}`}>
      <div className="proposal-nav">
        <nav aria-label="Principal">{NAV_LEFT.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</nav>
        <span className="xl:hidden" />
        <Link to="/" aria-label="SantoSha"><div className="proposal-logo" style={{ maskImage: `url(${logo})`, WebkitMaskImage: `url(${logo})` }} /></Link>
        <div className="proposal-nav-right">
          <nav aria-label="Secundaria">{NAV_RIGHT.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}</nav>
          <a className="proposal-contact" href={getWhatsAppUrl('Hola Fransury, quiero información para agendar una sesión.')} target="_blank" rel="noopener noreferrer">Escríbeme</a>
          <Button variant="ghost" size="icon" className="proposal-menu-toggle" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="proposal-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
        </div>
      </div>
      {open && <nav id="proposal-menu" className="proposal-mobile-menu" aria-label="Principal móvil">{links.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>)}<a href={getWhatsAppUrl('Hola Fransury, quiero información para agendar una sesión.')}>Escríbeme</a></nav>}
    </motion.header>
    <main>
      <section className="proposal-hero" aria-labelledby="proposal-title">
        <motion.img {...entry(-20, .9)} src={desktopPhoto.url} srcSet={`${mobilePhoto.url} 900w, ${desktopPhoto.url} 1920w`} sizes="100vw" width={1920} height={1280} fetchPriority="high" alt="Fransury González recostada sobre una almohada, sonriendo" className="proposal-photo" />
        <div className="proposal-shade" />
        <div className="proposal-copy">
          <h1 id="proposal-title" className="proposal-title" aria-label="Un lugar para volver a ti.">{words.map((line, row) => <span key={row} className="block" aria-hidden="true">{line.map((word, index) => <span key={word}>{index > 0 && ' '}<motion.span className="proposal-word" initial={reduce ? false : { opacity: 0, y: 10, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : .1 + (row * 3 + index) * .05, ease: 'easeOut' }}>{word}</motion.span></span>)}</span>)}</h1>
          <motion.p {...entry(20, 3, .2)} className="proposal-subtitle">Te acompaño a sanar experiencias difíciles y a soltar el peso que llevas en silencio. A tu ritmo, en línea, desde donde estés.</motion.p>
        </div>
      </section>
      <HomeSections />
    </main>
    <SiteFooter palette={palette} />
  </div>;
}
