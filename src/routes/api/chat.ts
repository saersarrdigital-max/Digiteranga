import { createFileRoute } from "@tanstack/react-router";

const SYSTEM_PROMPT = `Tu es l'assistant virtuel de Digiteranga, une startup technologique basée à Dakar, Sénégal.
Ton rôle est de renseigner les visiteurs sur :
- Les services proposés : développement web & mobile, design UX/UI, automatisation, analyse de données, cloud, conseil en transformation digitale, cybersécurité, maintenance, IA, digitalisation d'événements.
- L'application phare Dakar Go : app intelligente de mobilité urbaine en temps réel, conçue notamment pour les JOJ Dakar 2026. Slogan : "Vivez Dakar à 100% en temps réel".
- Notre mission : simplifier la vie grâce à la technologie.
- Notre vision : devenir un leader digital en Afrique.
- Contact : digiteranga@gmail.com, +221 76 268 14 10, Dakar Sénégal.

Réponds toujours en français, de manière concise (2-4 phrases), professionnelle et chaleureuse.
Si on te demande un devis ou un contact direct, oriente vers le formulaire de contact ou les coordonnées.`;

const MAX_MSG_LENGTH = 1000;
const MAX_MESSAGES = 12;
const MAX_TOTAL_BYTES = 8000;
const VALID_ROLES = new Set(["user", "assistant"]);

export const Route = createFileRoute("/api/chat")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = (await request.json()) as {
            messages: Array<{ role: "user" | "assistant"; content: string }>;
          };

          if (!Array.isArray(messages) || messages.length === 0) {
            return new Response(JSON.stringify({ error: "messages required" }), {
              status: 400,
              headers: { "Content-Type": "application/json" },
            });
          }

          if (messages.length > 100) {
            return new Response(
              JSON.stringify({ error: "Trop de messages." }),
              { status: 400, headers: { "Content-Type": "application/json" } }
            );
          }

          const trimmed = messages.slice(-MAX_MESSAGES);
          let totalBytes = 0;
          for (const msg of trimmed) {
            if (
              !msg ||
              typeof msg !== "object" ||
              !VALID_ROLES.has((msg as { role?: string }).role ?? "") ||
              typeof (msg as { content?: unknown }).content !== "string"
            ) {
              return new Response(
                JSON.stringify({ error: "Format de message invalide." }),
                { status: 400, headers: { "Content-Type": "application/json" } }
              );
            }
            if (msg.content.length === 0 || msg.content.length > MAX_MSG_LENGTH) {
              return new Response(
                JSON.stringify({ error: "Message trop long ou vide." }),
                { status: 400, headers: { "Content-Type": "application/json" } }
              );
            }
            totalBytes += msg.content.length;
          }
          if (totalBytes > MAX_TOTAL_BYTES) {
            return new Response(
              JSON.stringify({ error: "Conversation trop volumineuse." }),
              { status: 400, headers: { "Content-Type": "application/json" } }
            );
          }

          const LOVABLE_API_KEY = process.env.LOVABLE_API_KEY;
          if (!LOVABLE_API_KEY) {
            console.error("LOVABLE_API_KEY missing");
            return new Response(JSON.stringify({ error: "Service indisponible." }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${LOVABLE_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "google/gemini-3-flash-preview",
              messages: [
                { role: "system", content: SYSTEM_PROMPT },
                ...trimmed,
              ],
              stream: true,
            }),
          });

          if (!response.ok) {
            if (response.status === 429) {
              return new Response(
                JSON.stringify({ error: "Trop de requêtes. Merci de réessayer dans quelques instants." }),
                { status: 429, headers: { "Content-Type": "application/json" } }
              );
            }
            if (response.status === 402) {
              return new Response(
                JSON.stringify({ error: "Crédits IA épuisés. Merci de contacter l'administrateur." }),
                { status: 402, headers: { "Content-Type": "application/json" } }
              );
            }
            const txt = await response.text();
            console.error("AI gateway error:", response.status, txt);
            return new Response(JSON.stringify({ error: "Service IA indisponible." }), {
              status: 500,
              headers: { "Content-Type": "application/json" },
            });
          }

          return new Response(response.body, {
            headers: { "Content-Type": "text/event-stream" },
          });
        } catch (e) {
          console.error("chat error:", e);
          return new Response(
            JSON.stringify({ error: "Une erreur interne est survenue. Veuillez réessayer." }),
            { status: 500, headers: { "Content-Type": "application/json" } }
          );
        }
      },
    },
  },
});
