import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import Index from "./pages/Index";
import ScrollToTop from "./components/ScrollToTop";

// CMS Pages
import CmsLogin from "./pages/CmsLogin";
import AdminDashboard from "./pages/AdminDashboard";
import DynamicPage from "./pages/DynamicPage";
import BlogList from "./pages/BlogList";
import BlogPostView from "./pages/BlogPostView";
import CursoIniciacionYoga from "./pages/CursoIniciacionYoga";

import QuienSoy from "./pages/QuienSoy";
import Filosofia from "./pages/Filosofia";
import AcompanamientoIndividual from "./pages/AcompanamientoIndividual";
import SabiduriaCiclica from "./pages/SabiduriaCiclica";
import PortalHome from "./pages/PortalHome";
import MiProcesoIndividual from "./pages/MiProcesoIndividual";
import ProcesoDePareja from "./pages/ProcesoDePareja";
import CultivarBienestar from "./pages/CultivarBienestar";
import TerminosYCondiciones from "./pages/TerminosYCondiciones";
import TrafficSplitter from "./components/TrafficSplitter";
import Programas from "./pages/Programas";
import Testimonios from "./pages/Testimonios";
import PropuestaPortada from "./pages/PropuestaPortada";

/** Rutas con el lenguaje editorial (.lux). Admin y páginas del CMS quedan fuera. */
const LUX_PATHS = ["/propuesta-portada", "/", "/programas", "/clase-gratuita", "/blog", "/curso-iniciacion-yoga", "/quien-soy", "/filosofia", "/acompanamiento-individual",
  "/mi-proceso-individual", "/proceso-de-pareja", "/cultivar-bienestar", "/terminos-y-condiciones", "/sabiduria-ciclica-esencia-femenina", "/testimonios"];
const ThemeScope = ({ children }: { children: ReactNode }) => {
  const { pathname } = useLocation();
  const lux = LUX_PATHS.some((p) => pathname === p || (p !== "/" && pathname.startsWith(p + "/")));
  return lux ? <div className="lux">{children}</div> : <>{children}</>;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <ThemeScope>
        <Routes>
          <Route path="/" element={<PortalHome />} />
          <Route path="/propuesta-portada" element={<PropuestaPortada />} />
          <Route path="/clase-gratuita" element={<TrafficSplitter />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:slug" element={<BlogPostView />} />
          <Route path="/curso-iniciacion-yoga" element={<CursoIniciacionYoga />} />
          
          <Route path="/quien-soy" element={<QuienSoy />} />
          <Route path="/filosofia" element={<Filosofia />} />
          <Route path="/acompanamiento-individual" element={<AcompanamientoIndividual />} />
          <Route path="/mi-proceso-individual" element={<MiProcesoIndividual />} />
          <Route path="/proceso-de-pareja" element={<ProcesoDePareja />} />
          <Route path="/programas" element={<Programas />} />
          <Route path="/cultivar-bienestar" element={<CultivarBienestar />} />
          <Route path="/sabiduria-ciclica-esencia-femenina" element={<SabiduriaCiclica />} />
          <Route path="/terminos-y-condiciones" element={<TerminosYCondiciones />} />

          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/terapia-individual" element={<Navigate to="/mi-proceso-individual" replace />} />

          {/* CMS Administration Panel */}
          <Route path="/admin/login" element={<CmsLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/testimonios" element={<Testimonios />} />
          <Route path="*" element={<DynamicPage />} />
        </Routes>
        </ThemeScope>
      </BrowserRouter>
      </MotionConfig>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
