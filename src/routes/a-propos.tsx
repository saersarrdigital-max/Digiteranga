import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Target, Eye, Heart, Sparkles } from "lucide-react";
import aboutImage from "../assets/about-team.jpg";
import teamChefProjet from "../assets/team-chef-projet.png";
import teamMarketing from "../assets/team-marketing.png";
import teamDesigner from "../assets/team-designer.png";
import teamDeveloppeur from "../assets/team-developpeur.png";
import teamCommunity from "../assets/team-community.png";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — Digiteranga" },
      { name: "description", content: "Digiteranga, startup dakaroise spécialisée en transformation digitale. Notre mission, vision et valeurs." },
      { property: "og:title", content: "À propos — Digiteranga" },
      { property: "og:description", content: "Notre mission : simplifier la vie grâce à la technologie. Notre vision : devenir un leader digital en Afrique." },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    icon: Target,
    title: "Notre mission",
    text: "Simplifier la vie grâce à la technologie en créant des solutions digitales accessibles, fiables et utiles au quotidien.",
  },
  {
    icon: Eye,
    title: "Notre vision",
    text: "Devenir un leader digital en Afrique en plaçant l'innovation locale au service de l'expérience humaine.",
  },
  {
    icon: Heart,
    title: "Nos valeurs",
    text: "Excellence, intégrité, créativité et engagement envers nos clients comme envers la communauté dakaroise.",
  },
];

const team = [
  { name: "Chef de projet", role: "Pilotage & coordination", image: teamChefProjet },
  { name: "Marketing & Communication", role: "Stratégie & visibilité", image: teamMarketing },
  { name: "Designer", role: "UI/UX & identité visuelle", image: teamDesigner },
  { name: "Développeur", role: "Web & applications", image: teamDeveloppeur },
  { name: "Community Manager", role: "Réseaux sociaux & engagement", image: teamCommunity },
];

function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-28 grid gap-12 lg:grid-cols-2 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">À propos</span>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold tracking-tight">
            Une startup au cœur de l'<span className="text-gradient">innovation africaine</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Digiteranga est une startup spécialisée dans la transformation digitale et le
            développement de solutions technologiques innovantes. Nous concevons des
            applications et outils numériques pour améliorer les services, la communication
            et l'expérience utilisateur à Dakar et au-delà.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Basée à Dakar, notre équipe pluridisciplinaire combine expertise technique et
            ancrage local pour construire des produits qui font sens.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 text-sm text-accent font-medium">
            <Sparkles className="h-4 w-4" />
            Tech locale • Impact global
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-gradient-brand opacity-20 blur-3xl rounded-full" />
          <img
            src={aboutImage}
            alt="Équipe Digiteranga"
            width={1200}
            height={900}
            loading="lazy"
            className="relative rounded-3xl border border-border shadow-card w-full"
          />
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl bg-card border border-border p-8 hover-lift shadow-soft"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
                <p.icon className="h-7 w-7 text-primary-foreground" />
              </span>
              <h2 className="mt-6 text-2xl font-display font-semibold">{p.title}</h2>
              <p className="mt-3 text-muted-foreground leading-relaxed">{p.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Notre équipe</span>
          <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold tracking-tight">
            Les talents derrière <span className="text-gradient">Digiteranga</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Une équipe passionnée et complémentaire au service de vos projets digitaux.
          </p>
        </div>

        <div className="grid gap-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-2xl overflow-hidden bg-card border border-border shadow-soft hover-lift"
            >
              <div className="aspect-[4/5] overflow-hidden bg-primary">
                <img
                  src={member.image}
                  alt={`${member.name} — Digiteranga`}
                  loading="lazy"
                  className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-display text-lg font-semibold">{member.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
