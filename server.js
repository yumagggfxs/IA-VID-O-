// VYRA AI — serveur sécurisé
// Node.js 20+
// Installation : npm install
// Lancement : npm start
import express from "express";
import OpenAI from "openai";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const client = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

app.get("/api/status", (_req, res) => {
  res.json({
    openaiConfigured: Boolean(client),
    videoEngineConfigured: Boolean(process.env.VIDEO_API_URL && process.env.VIDEO_API_KEY)
  });
});

// OpenAI transforme une idée courte en prompt cinématographique détaillé.
// Cette route ne génère PAS le fichier vidéo.
app.post("/api/improve-prompt", async (req, res) => {
  try {
    if (!client) {
      return res.status(503).json({ error: "Clé OpenAI absente du fichier .env sur le serveur." });
    }
    const { idea, style, format, duration } = req.body || {};
    if (!idea || typeof idea !== "string" || idea.trim().length < 5) {
      return res.status(400).json({ error: "Décris ton idée en au moins 5 caractères." });
    }

    const response = await client.responses.create({
      model: process.env.OPENAI_TEXT_MODEL || "gpt-6.3-astra",
      instructions: `Tu es directeur artistique et expert en prompts de génération vidéo.
Réécris l'idée de l'utilisateur en un prompt de génération vidéo professionnel, concret et visuel.
Décris le sujet, l'action, le décor, la lumière, les mouvements de caméra, l'ambiance,
les détails réalistes, la continuité des mouvements et la qualité cinématographique.
Évite les formulations vagues. N'invente pas de texte incrusté ni de dialogue sauf si demandé.
Réponds en français. Donne uniquement le prompt final, sans commentaire.`,
      input: `Idée : ${idea.trim()}
Style : ${style || "Cinématique réaliste"}
Format : ${format || "16:9 paysage"}
Durée visée : ${duration || "8 secondes"}`
    });

    res.json({ prompt: response.output_text || "Aucun prompt n'a été retourné." });
  } catch (error) {
    console.error("OpenAI error:", error?.message || error);
    res.status(500).json({ error: "Erreur lors de la préparation du prompt. Vérifie la clé, le modèle et la facturation API." });
  }
});

// Point d'intégration prévu pour un véritable fournisseur vidéo.
// On ne simule pas une génération : cette route avertit tant qu'aucun fournisseur n'est branché.
app.post("/api/generate-video", async (_req, res) => {
  if (!process.env.VIDEO_API_URL || !process.env.VIDEO_API_KEY) {
    return res.status(501).json({
      error: "Aucun moteur vidéo n'est encore connecté. Le prompt est prêt, mais aucun fichier vidéo n'a été généré."
    });
  }
  return res.status(501).json({
    error: "Les identifiants vidéo sont présents, mais l'adaptateur de ce fournisseur reste à configurer."
  });
});

app.listen(PORT, () => {
  console.log(`VYRA AI ouvert sur http://localhost:${PORT}`);
});
