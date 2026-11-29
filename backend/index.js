import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Tiny built-in phrase dictionary so the fallback still produces a
// real translation for a handful of common demo phrases even with no
// external API key wired in. Add to this as you script your demo.
const DICTIONARY = {
  "hi->en": {
    "namaste": "hello",
    "dhanyavaad": "thank you",
    "kitna hai": "how much is it",
    "theek hai": "okay",
    "mujhe madad chahiye": "I need help",
  },
  "en->hi": {
    "hello": "namaste",
    "thank you": "dhanyavaad",
    "how much": "kitna",
    "okay": "theek hai",
    "i need help": "mujhe madad chahiye",
  },
};

app.post("/translate", (req, res) => {
  const { text, from, to } = req.body || {};
  if (!text || !from || !to) {
    return res.status(400).json({ error: "text, from, and to are required" });
  }

  const table = DICTIONARY[`${from}->${to}`] || {};
  const hit = table[text.trim().toLowerCase()];

  // TODO: swap this for a real cloud translation API call if you get
  // an API key before the demo. Until then, dictionary hit or a
  // clearly-marked passthrough keeps the live demo from breaking.
  const translation = hit || `${text} (untranslated — fallback had no match)`;

  res.json({ translation, source: hit ? "dictionary" : "passthrough" });
});

app.get("/health", (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`BolSetu fallback server running on http://localhost:${PORT}`);
});
