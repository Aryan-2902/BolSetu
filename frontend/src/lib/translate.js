import { pipeline } from "@huggingface/transformers";

// NLLB-200 language codes used by the model.
const LANG_CODES = { hi: "hin_Deva", en: "eng_Latn" };

const MODEL_LOAD_TIMEOUT_MS = 15000;
const TRANSLATE_TIMEOUT_MS = 3000;
const FALLBACK_URL = "http://localhost:3001/translate";

let translatorPromise = null;
let modelFailed = false;

function withTimeout(promise, ms) {
  return Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error("timeout")), ms)
    ),
  ]);
}

/**
 * Kicks off loading the on-device translation model. Call this once,
 * as early as possible (e.g. on app mount), so it's warm by the time
 * the user speaks. Returns a promise you can await to show a
 * "loading translator..." state.
 */
export function preloadTranslator(onProgress) {
  if (!translatorPromise) {
    translatorPromise = withTimeout(
      pipeline("translation", "Xenova/nllb-200-distilled-600M", {
        dtype: "q8",
        progress_callback: onProgress,
      }),
      MODEL_LOAD_TIMEOUT_MS
    ).catch((err) => {
      console.error("On-device model failed to load:", err);
      modelFailed = true;
      throw err;
    });
  }
  return translatorPromise;
}

/**
 * Translates one span of text from one language to another.
 * Tries the on-device model first; falls back to the local Express
 * server if the model failed to load or the call itself times out.
 */
export async function translateSpan(text, fromLang, toLang) {
  if (fromLang === toLang) return text;

  if (!modelFailed) {
    try {
      const translator = await preloadTranslator();
      const result = await withTimeout(
        translator(text, {
          src_lang: LANG_CODES[fromLang],
          tgt_lang: LANG_CODES[toLang],
        }),
        TRANSLATE_TIMEOUT_MS
      );
      return result[0].translation_text;
    } catch (err) {
      console.warn("On-device translation failed, falling back:", err);
      modelFailed = true;
    }
  }

  return translateViaFallback(text, fromLang, toLang);
}

async function translateViaFallback(text, fromLang, toLang) {
  try {
    const res = await fetch(FALLBACK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, from: fromLang, to: toLang }),
    });
    const data = await res.json();
    return data.translation;
  } catch (err) {
    console.error("Fallback translation also failed:", err);
    return `[untranslated] ${text}`;
  }
}
