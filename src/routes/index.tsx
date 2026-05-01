import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Rocket, Users, Award, MapPin, Star, Quote } from "lucide-react";
import heroImage from "../assets/hero-smartcity.jpg";
import heroVideo from "../assets/hero-digiteranga.mp4.asset.json";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Digiteranga — Vivez Dakar à 100% en temps réel" },
      { name: "description", content: "Startup technologique basée à Dakar : applications web & mobiles, IA, cloud, cybersécurité. Découvrez Dakar Go, l'app mobilité pour les JOJ 2026." },
      { property: "og:title", content: "Digiteranga — Vivez Dakar à 100% en temps réel" },
      { property: "og:description", content: "Solutions digitales innovantes pour réinventer la mobilité et l'expérience urbaine à Dakar." },
    ],
  }),
  component: Index,
});

const stats = [
  { value: "10+", label: "Services experts" },
  { value: "2026", label: "JOJ Dakar" },
  { value: "100%", label: "Temps réel" },
];

const whyUs = [
  { icon: Sparkles, title: "Innovation", desc: "Une R&D continue pour rester à la pointe des technologies émergentes." },
  { icon: Rocket, title: "Rapidité", desc: "Méthodes agiles et livraisons rapides sans compromis sur la qualité." },
  { icon: Award, title: "Expertise", desc: "Une équipe pluridisciplinaire spécialisée en produits numériques." },
  { icon: Users, title: "Sur mesure", desc: "Des solutions pensées spécifiquement pour vos enjeux métier." },
];

const testimonials = [
  {
    quote: "Digiteranga a transformé notre façon de communiquer avec nos clients. L'app livrée dépasse nos attentes.",
    name: "Awa Diop",
    role: "Directrice Marketing, Sahel Logistics",
    company: "Sahel Logistics",
    initials: "SL",
    rating: 5,
    accent: "from-primary to-primary/70",
  },
  {
    quote: "Une équipe à l'écoute, rapide et techniquement excellente. Nous recommandons sans hésiter.",
    name: "Mamadou Sy",
    role: "CEO, Teranga Events",
    company: "Teranga Events",
    initials: "TE",
    rating: 5,
    accent: "from-accent to-accent/70",
  },
  {
    quote: "Leur expertise IA nous a permis d'automatiser 70% de nos processus. Un partenaire stratégique.",
    name: "Fatou Ndiaye",
    role: "COO, Dakar Fintech",
    company: "Dakar Fintech",
    initials: "DF",
    rating: 5,
    accent: "from-primary to-accent",
  },
  {
    quote: "Le site e-commerce livré nous a fait passer de 50 à 800 commandes par mois. Un vrai accélérateur business.",
    name: "Cheikh Ba",
    role: "Fondateur, Baobab Market",
    company: "Baobab Market",
    initials: "BM",
    rating: 5,
    accent: "from-[oklch(0.72_0.18_55)] to-primary",
  },
];

function Index() {
  const [openTestimonial, setOpenTestimonial] = useState<number | null>(null);
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-soft">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              Transformons vos idées en solutions digitales
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-foreground">
              Transformons vos <span className="text-gradient">idées</span><br />
              en solutions digitales
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              <span className="font-semibold text-foreground">Digiteranga</span> est une startup
              technologique qui conçoit des solutions digitales innovantes pour simplifier la
              vie urbaine et révéler tout le potentiel de l'Afrique connectée.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-7 py-4 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
              >
                Découvrir
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/projets"
                className="inline-flex items-center gap-2 rounded-xl bg-card border border-border px-7 py-4 text-base font-semibold text-foreground hover:border-primary/50 transition-colors shadow-soft"
              >
                <MapPin className="h-5 w-5 text-accent" fill="oklch(0.72 0.18 55)" />
                L'app Dakar Go
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-bold text-gradient">{s.value}</div>
                  <div className="mt-1 text-xs text-muted-foreground uppercase tracking-wider">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-gradient-brand opacity-10 blur-3xl rounded-full" />
            <video
              src={heroVideo.url}
              poster={heroImage}
              autoPlay
              loop
              muted
              playsInline
              className="relative w-full aspect-video rounded-3xl border border-border shadow-card object-cover"
            />
            <div className="pointer-events-none absolute bottom-4 left-4 right-4 rounded-xl bg-background/70 backdrop-blur-md border border-border px-4 py-2 text-sm font-medium text-foreground">
              Vivez Dakar à 100% en temps réel
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Pourquoi nous</span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold tracking-tight">
            Quatre raisons de nous <span className="text-gradient">choisir</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Des fondations solides pour construire ensemble des produits qui marquent.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl bg-card border border-border p-7 hover-lift"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-gradient-brand group-hover:text-primary-foreground transition-all">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-display font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-secondary/30 py-14 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs sm:text-sm font-semibold text-accent uppercase tracking-widest">Témoignages</span>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl md:text-5xl font-bold tracking-tight">
              Ils nous font <span className="text-gradient-accent">confiance</span>
            </h2>
          </div>

          <div className="mt-8 md:mt-14 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl bg-card border border-border p-5 sm:p-7 shadow-soft hover-lift overflow-hidden"
              >
                <Quote className="absolute top-4 right-4 h-7 w-7 sm:h-8 sm:w-8 text-primary/10 group-hover:text-primary/20 transition-colors" />

                {/* Header: logo + name (side by side on mobile for compactness) */}
                <div className="flex items-center gap-3 sm:block">
                  <div className={`inline-flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${t.accent} text-white font-display font-bold text-sm shadow-soft`}>
                    {t.initials}
                  </div>
                  <div className="sm:hidden min-w-0">
                    <div className="font-semibold text-foreground text-sm truncate">{t.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{t.role}</div>
                  </div>
                </div>

                {/* Stars */}
                <div className="mt-3 sm:mt-4 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-[oklch(0.78_0.16_85)] text-[oklch(0.78_0.16_85)]" />
                  ))}
                </div>

                <p className="mt-3 sm:mt-4 text-[0.95rem] sm:text-sm text-foreground leading-relaxed line-clamp-3 sm:line-clamp-none">
                  "{t.quote}"
                </p>

                {/* Mobile-only "Lire l'avis" button */}
                <button
                  type="button"
                  onClick={() => setOpenTestimonial(i)}
                  className="sm:hidden mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary/80 transition-colors"
                >
                  Lire l'avis
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                {/* Footer identity (desktop/tablet only — already shown in mobile header) */}
                <div className="hidden sm:block mt-6 pt-5 border-t border-border">
                  <div className="font-semibold text-foreground text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.role}</div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile testimonial modal */}
          <Dialog open={openTestimonial !== null} onOpenChange={(o) => !o && setOpenTestimonial(null)}>
            <DialogContent className="sm:hidden max-w-[92vw] rounded-2xl">
              {openTestimonial !== null && (
                <>
                  <DialogHeader>
                    <div className="flex items-center gap-3">
                      <div className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${testimonials[openTestimonial].accent} text-white font-display font-bold text-sm shadow-soft`}>
                        {testimonials[openTestimonial].initials}
                      </div>
                      <div className="text-left min-w-0">
                        <DialogTitle className="text-base">{testimonials[openTestimonial].name}</DialogTitle>
                        <DialogDescription className="text-xs">{testimonials[openTestimonial].role}</DialogDescription>
                      </div>
                    </div>
                  </DialogHeader>
                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonials[openTestimonial].rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-[oklch(0.78_0.16_85)] text-[oklch(0.78_0.16_85)]" />
                    ))}
                  </div>
                  <p className="text-[0.95rem] text-foreground leading-relaxed">
                    "{testimonials[openTestimonial].quote}"
                  </p>
                </>
              )}
            </DialogContent>
          </Dialog>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl bg-gradient-brand p-10 md:p-16 text-center shadow-glow">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground">
            Prêt à digitaliser votre projet ?
          </h2>
          <p className="mt-4 text-primary-foreground/90 max-w-xl mx-auto">
            Échangeons sur votre vision et construisons ensemble la solution qui fera la différence.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-background px-7 py-4 text-base font-semibold text-foreground hover:bg-secondary transition shadow-card"
          >
            Démarrer un projet
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
