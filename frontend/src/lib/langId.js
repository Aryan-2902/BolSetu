// Simple script-detection + common-word fallback for code-switched
// Hindi/English sentences. Good enough for a hackathon demo scope.

const DEVANAGARI = /[ऀ-ॿ]/;

// Common romanized Hindi function words — extend this list as you test
// with real sentences.
const HINDI_COMMON_WORDS = new Set([
  "hai", "hain", "nahi", "nahin", "kya", "aur", "mein", "main",
  "kaise", "accha", "theek", "haan", "ji", "bhi", "toh", "to",
  "kar", "karo", "karna", "wala", "wali", "bahut", "bohot", "bas",
  "yaar", "abhi", "kal", "aaj", "kyun", "kyu", "matlab", "lekin",
]);

/**
 * Splits a sentence into contiguous language-tagged spans.
 * e.g. "mujhe office jana hai but traffic bahut hai"
 *   -> [{ lang: "hi", text: "mujhe" }, { lang: "en", text: "office" }, ...]
 * Adjacent words of the same language are merged into one span.
 */
export function splitIntoSpans(text) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const spans = [];
  let current = { lang: null, text: [] };

  for (const word of words) {
    const lang = detectWordLang(word);
    if (current.lang && current.lang !== lang) {
      spans.push({ lang: current.lang, text: current.text.join(" ") });
      current = { lang, text: [] };
    }
    current.lang = current.lang || lang;
    current.text.push(word);
  }
  if (current.text.length) {
    spans.push({ lang: current.lang, text: current.text.join(" ") });
  }
  return spans;
}

function detectWordLang(word) {
  const cleaned = word.replace(/[^\p{L}]/gu, "");
  if (DEVANAGARI.test(cleaned)) return "hi";
  if (HINDI_COMMON_WORDS.has(cleaned.toLowerCase())) return "hi";
  return "en";
}
