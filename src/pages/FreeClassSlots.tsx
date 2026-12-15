import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Seo from "@/components/Seo";
import { useVisualSettings } from "@/hooks/useVisualSettings";
import { motion } from "framer-motion";
import { Users, Lightbulb, MessageCircle, Star } from "lucide-react";

const FreeClassSlots = () => {
  const { settings, palette } = useVisualSettings();

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Seo
        title="Clase de yoga gratis en video | SantoSha"
        description="Una clase de yoga en video, gratis. Respiración, movimiento y meditación guiados. Puedes hacerla sin haber practicado yoga antes."
        path="/clase-gratuita"
      />
      <Header palette={palette} brandName={settings?.brandName} />
      <main className="flex-grow flex flex-col items-center px-4 py-8 md:py-12">

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="w-full max-w-4xl"
            >
                <div className="text-center mb-10">
                    <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold mb-4">
                        Tu Clase Gratuita
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Aquí está tu clase gratuita.
                    </p>
                </div>

                <div className="relative w-full aspect-video bg-card rounded-2xl overflow-hidden border border-border/60">
                    <iframe
                        src="https://www.youtube.com/embed/73lQA_Lyz_I?autoplay=1&mute=1&rel=0&modestbranding=1&showinfo=0&disablekb=1&iv_load_policy=3"
                        title="Clase Gratuita"
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                </div>

                {/* Mantras Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="mt-12 bg-card rounded-2xl p-8 md:p-10 border border-border/60"
                >
                    <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-semibold text-primary italic mb-8">
                        Kundalini Yoga<br />
                        Kriya y mantras para Crear Equilibrio
                    </h2>

                    <div className="space-y-8">
                        {/* Ong Namo Guru dev namo */}
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                                <Lightbulb className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg md:text-xl mb-2">Ong Namo Guru dev namo</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Es el Adi Mantra del Kundalini Yoga, que significa "Me inclino ante la sabiduría divina, me inclino ante el maestro divino interior", conectándote con la sabiduría universal y tu guía espiritual para centrarte y recibir energía en la práctica, uniendo tu yo finito con la conciencia infinita.
                                </p>
                            </div>
                        </div>

                        {/* Sat nam */}
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                                <MessageCircle className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg md:text-xl mb-2">Sat nam</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    "Yo soy la verdad", "Mi esencia es la verdad", o "La verdad que habita en mi, saluda la verdad que habita en ti"
                                </p>
                            </div>
                        </div>

                        {/* AR */}
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center">
                                <Star className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg md:text-xl mb-2">AR</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    Representa el aspecto creativo infinito. Se vibra contrayendo el punto del ombligo.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Next Steps / CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    className="mt-12 bg-card rounded-2xl p-8 md:p-10 border border-border/60"
                >
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-center mb-4">
                        Si te gustó la clase
                    </h2>
                    <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
                        Con el Curso de iniciación al yoga practicas en vivo conmigo, en un grupo pequeño, con un módulo nuevo cada dos meses.
                    </p>

                    <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mb-8">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                                <Users className="w-5 h-5 text-primary" />
                                <span className="font-medium text-foreground">Cupos disponibles hoy</span>
                            </div>
                            <span className="font-bold text-primary">3 restantes</span>
                        </div>
                        <div className="w-full bg-primary/10 rounded-full h-3 overflow-hidden">
                            <div className="bg-primary h-full rounded-full w-[85%] animate-pulse" />
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 text-center">
                            ¡Casi lleno! <span className="font-semibold">17 personas</span> se han unido a la comunidad
                        </p>
                    </div>

                    <div className="text-center">
                        <Link to="/curso-iniciacion-yoga" className="inline-flex items-center justify-center min-h-[44px] w-full md:w-auto px-9 py-4 border border-brand-mauve bg-brand-mauve text-primary-foreground text-[11px] tracking-[0.3em] uppercase hover:bg-brand-ink hover:border-brand-ink transition-colors duration-500 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold focus-visible:ring-offset-4">
              Conocer el curso
            </Link>
                    </div>
                </motion.div>
            </motion.div>
        </main>
    </div>
  );
};

export default FreeClassSlots;
