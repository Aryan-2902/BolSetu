import { translateFallback } from "../services/dictionary.service.js";

export function postTranslate(req, res) {
  const { text, from, to } = req.body || {};
  if (!text || !from || !to) {
    return res.status(400).json({ error: "text, from, and to are required" });
  }

  const result = translateFallback(text, from, to);
  res.json(result);
}
