import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Code2, Palette, Workflow, BarChart3, Cloud, Lightbulb,
  ShieldCheck, Wrench, Brain, CalendarDays, ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Digiteranga" },
      { name: "description", content: "Apps web & mobiles, UX/UI, cloud, IA, cybersécurité, conseil. 10 expertises pour propulser votre transformation digitale." },
      { property: "og:title", content: "Services — Digiteranga" },
      { property: "og:description", content: "Découvrez nos 10 expertises digitales : développement, design, cloud, IA, cybersécurité et plus." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Code2, title: "Développement web & mobile", desc: "Applications performantes, modernes et évolutives sur iOS, Android et web." },
  { icon: Palette, title: "Design UX/UI", desc: "Interfaces élégantes et intuitives pensées pour vos utilisateurs." },
  { icon: Workflow, title: "Automatisation des processus", desc: "Workflows intelligents pour gagner en efficacité et réduire les erreurs." },
  { icon: BarChart3, title: "Analyse de données & reporting", desc: "Tableaux de bord clairs pour décider plus vite et mieux." },
  { icon: Cloud, title: "Solutions cloud", desc: "Infrastructure scalable, sécurisée et optimisée pour vos coûts." },
  { icon: Lightbulb, title: "Conseil en transformation digitale", desc: "Stratégies sur mesure pour digitaliser durablement votre activité." },
  { icon: ShieldCheck, title: "Cybersécurité", desc: "Audits, protection des données et conformité aux standards." },
  { icon: Wrench, title: "Maintenance & support", desc: "Disponibilité et assistance technique en continu." },
  { icon: Brain, title: "Intelligence artificielle", desc: "Modèles IA appliqués à vos besoins métiers concrets." },
  { icon: CalendarDays, title: "Digitalisation d'événements", desc: "Plateformes pour vos événements physiques, hybrides et virtuels." },
];

function ServicesPage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Services</span>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold tracking-tight">
            Des expertises pour <span className="text-gradient">accélérer votre digitalisation</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            De la stratégie au déploiement, nous couvrons l'ensemble du cycle de vie de vos
            produits numériques avec une équipe qualifiée et passionnée.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="group rounded-2xl bg-card border border-border p-7 hover-lift shadow-soft"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-gradient-brand group-hover:text-primary-foreground transition-all">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-display font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-gradient-brand p-10 md:p-14 text-center shadow-glow">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
            Un service qui correspond à votre besoin ?
          </h2>
          <p className="mt-4 text-primary-foreground/90 max-w-xl mx-auto">
            Discutons de votre projet et trouvons la combinaison idéale pour vous accompagner.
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
