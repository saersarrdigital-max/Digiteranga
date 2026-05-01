import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Bell, Trophy, Users, ShoppingBag, GraduationCap } from "lucide-react";
import appImage from "../assets/dakar-go-app.jpg";
import dakarGoVideo from "../assets/dakar-go-mobility.mp4.asset.json";
import dakarGoLogo from "../assets/dakar-go-logo.png";

export const Route = createFileRoute("/projets")({
  head: () => ({
    meta: [
      { title: "Projets — Digiteranga" },
      { name: "description", content: "Découvrez Dakar Go, notre app phare de mobilité urbaine, et nos autres réalisations digitales." },
      { property: "og:title", content: "Projets — Digiteranga" },
      { property: "og:description", content: "Dakar Go et nos projets digitaux qui transforment l'expérience urbaine en Afrique." },
    ],
  }),
  component: ProjectsPage,
});

const features = [
  { icon: MapPin, title: "Mobilité intelligente", desc: "Itinéraires optimisés et navigation en temps réel." },
  { icon: Bell, title: "Info en temps réel", desc: "Alertes événements, transports et points d'intérêt." },
  { icon: Trophy, title: "Spécial JOJ 2026", desc: "Une expérience pensée pour les Jeux Olympiques de la Jeunesse." },
  { icon: Users, title: "Pour tous", desc: "Visiteurs, athlètes et habitants de Dakar." },
];

const otherProjects = [
  {
    icon: ShoppingBag,
    tag: "E-commerce",
    title: "Plateforme de marché local",
    desc: "Une marketplace dédiée aux artisans dakarois avec paiement mobile intégré.",
    color: "bg-gradient-brand",
  },
  {
    icon: GraduationCap,
    tag: "EdTech",
    title: "Plateforme d'apprentissage",
    desc: "Solution de e-learning multilingue pour les écoles et universités d'Afrique de l'Ouest.",
    color: "bg-gradient-accent",
  },
  {
    icon: Bell,
    tag: "Événementiel",
    title: "App de gestion d'événements",
    desc: "Billetterie, programme et notifications pour les conférences et festivals.",
    color: "bg-gradient-orange",
  },
];

function ProjectsPage() {
  return (
    <div>
      {/* DAKAR GO HERO */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid gap-12 lg:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={dakarGoLogo}
            alt="Dakar Go logo"
            className="h-24 md:h-32 w-auto mb-6"
          />
          <span className="inline-flex items-center gap-2 rounded-full bg-yellow-400/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-black dark:text-yellow-300">
            <MapPin className="h-3.5 w-3.5" fill="#FACC15" color="#FACC15" />
            Projet phare
          </span>
          <h1 className="mt-4 font-display text-5xl md:text-7xl font-bold tracking-tight">
            <span className="text-black dark:text-white">Dakar </span>
            <span style={{ color: "#FACC15" }}>Go</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl font-display font-medium text-black dark:text-white">
            La mobilité urbaine, réinventée.
          </p>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Dakar Go est une application intelligente conçue pour améliorer la mobilité et
            l'accès à l'information en temps réel. Elle accompagne notamment les visiteurs
            et participants des grands événements comme les
            <span className="text-foreground font-semibold"> JOJ Dakar 2026</span>.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="https://dakargo-guide.lovable.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl px-7 py-4 text-base font-semibold shadow-glow transition-transform hover:scale-105"
              style={{ backgroundColor: "#FACC15", color: "#000" }}
            >
              Visiter l'app
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl bg-card border border-border px-7 py-4 text-base font-semibold text-foreground hover:border-primary/50 transition shadow-soft"
            >
              Voir les fonctionnalités
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-card border border-border px-7 py-4 text-base font-semibold text-foreground hover:border-primary/50 transition shadow-soft"
            >
              Devenir partenaire
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-8 bg-gradient-brand opacity-15 blur-3xl rounded-full" />
          <video
            src={dakarGoVideo.url}
            poster={appImage}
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
      </section>

      {/* FEATURES */}
      <section id="features" className="mx-auto max-w-7xl px-6 pb-24">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Conçu pour <span className="text-gradient-accent">tout le monde</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Une app pensée pour transformer chaque déplacement en expérience fluide.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="rounded-2xl bg-card border border-border p-6 hover-lift shadow-soft"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-brand shadow-glow">
                <f.icon className="h-5 w-5 text-primary-foreground" />
              </span>
              <h3 className="mt-4 font-display font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* OTHER PROJECTS */}
      <section className="bg-secondary/30 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">Autres réalisations</span>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold tracking-tight">
              Des projets qui <span className="text-gradient">font la différence</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {otherProjects.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group rounded-2xl bg-card border border-border overflow-hidden hover-lift shadow-soft"
              >
                <div className={`${p.color} h-32 flex items-center justify-center`}>
                  <p.icon className="h-14 w-14 text-white" strokeWidth={1.5} />
                </div>
                <div className="p-7">
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest">{p.tag}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl bg-gradient-brand p-10 md:p-14 text-center shadow-glow">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
            Un projet ? Travaillons ensemble.
          </h2>
          <p className="mt-4 text-primary-foreground/90 max-w-xl mx-auto">
            Discutons de votre vision et construisons des solutions digitales qui marquent.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-background px-7 py-4 text-base font-semibold text-foreground hover:bg-secondary transition shadow-card"
          >
            Nous contacter
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
