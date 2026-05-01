import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Digiteranga" },
      { name: "description", content: "Contactez Digiteranga à Dakar. Email, téléphone et formulaire pour démarrer votre projet digital." },
      { property: "og:title", content: "Contact — Digiteranga" },
      { property: "og:description", content: "Parlons de votre projet digital. Email, téléphone et formulaire de contact." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(1, "Nom requis").max(100),
  email: z.string().trim().email("Email invalide").max(255),
  message: z.string().trim().min(5, "Message trop court").max(1000),
});

function ContactPage() {
  const [status, setStatus] = useState<null | "ok" | "error">(null);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Erreur");
      setStatus("error");
      return;
    }
    setError(null);
    setStatus("ok");
    e.currentTarget.reset();
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <span className="text-sm font-semibold text-primary uppercase tracking-widest">Contact</span>
        <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold tracking-tight">
          Parlons de votre <span className="text-gradient">projet</span>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Une idée, un besoin ? Notre équipe vous répond rapidement, où que vous soyez.
        </p>
      </motion.div>

      <div className="mt-14 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          {[
            { icon: Mail, label: "Email", value: "digiteranga@gmail.com" },
            { icon: Phone, label: "Téléphone", value: "+221 76 268 14 10" },
            { icon: MapPin, label: "Adresse", value: "Dakar, Sénégal" },
          ].map((c) => (
            <div
              key={c.label}
              className="flex items-start gap-4 rounded-2xl bg-card border border-border p-5 hover-lift shadow-soft"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-brand shadow-glow shrink-0">
                <c.icon className="h-5 w-5 text-primary-foreground" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{c.label}</div>
                <div className="mt-1 font-medium text-foreground">{c.value}</div>
              </div>
            </div>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="lg:col-span-3 rounded-2xl bg-card border border-border p-8 space-y-5 shadow-soft"
        >
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="name">Nom</label>
            <input
              id="name"
              name="name"
              required
              maxLength={100}
              className="mt-2 w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring transition"
              placeholder="Votre nom"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              maxLength={255}
              className="mt-2 w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring transition"
              placeholder="vous@exemple.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-foreground" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              required
              maxLength={1000}
              rows={5}
              className="mt-2 w-full rounded-lg bg-background border border-border px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring transition resize-none"
              placeholder="Décrivez votre projet..."
            />
          </div>

          {status === "error" && (
            <p className="text-sm text-destructive">{error}</p>
          )}
          {status === "ok" && (
            <p className="text-sm font-medium" style={{ color: "oklch(0.55 0.18 145)" }}>
              ✓ Merci ! Votre message a bien été pris en compte.
            </p>
          )}

          <button
            type="submit"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-7 py-3.5 text-base font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105"
          >
            Envoyer
            <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </form>
      </div>
    </div>
  );
}
