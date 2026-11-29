// Tiny built-in phrase dictionary so the fallback still produces a
// real translation for common demo phrases even with no external API
// key wired in. Isolated here so swapping in a real translation API
// later is a one-file change — see translateFallback() below.
const DICTIONARY = {
  "hi->en": {
    "namaste": "hello",
    "dhanyavaad": "thank you",
    "kitna hai": "how much is it",
    "kitna hai yeh": "how much is this",
    "theek hai": "okay",
    "haan": "yes",
    "nahi": "no",
    "mujhe madad chahiye": "I need help",
    "kaise ho": "how are you",
    "aap kaise hain": "how are you",
    "rent kab tak dena hai": "when is the rent due",
  },
  "en->hi": {
    "hello": "namaste",
    "thank you": "dhanyavaad",
    "how much": "kitna",
    "how much is this": "yeh kitne ka hai",
    "okay": "theek hai",
    "yes": "haan",
    "no": "nahi",
    "i need help": "mujhe madad chahiye",
    "how are you": "aap kaise hain",
  },
};

export function translateFallback(text, from, to) {
  const table = DICTIONARY[`${from}->${to}`] || {};
  const hit = table[text.trim().toLowerCase()];

  // TODO: swap this branch for a real cloud translation API call if
  // you get an API key before the demo. Until then, a dictionary hit
  // or a clearly-marked passthrough keeps the live demo from breaking
  // instead of throwing an error.
  return {
    translation: hit || `${text} (untranslated — fallback had no match)`,
    source: hit ? "dictionary" : "passthrough",
  };
}
