import { useEffect, useState, useCallback } from "react";
import { preloadTranslator, translateSpan } from "../lib/translate";
import { splitIntoSpans } from "../lib/langId";

export function useTranslator() {
  const [modelReady, setModelReady] = useState(false);
  const [modelFailed, setModelFailed] = useState(false);

  useEffect(() => {
    preloadTranslator()
      .then(() => setModelReady(true))
      .catch(() => setModelFailed(true));
  }, []);

  const translateSentence = useCallback(async (text, fromLang, toLang) => {
    const spans = splitIntoSpans(text);
    const translatedParts = await Promise.all(
      spans.map((s) => translateSpan(s.text, s.lang, toLang))
    );
    return translatedParts.join(" ");
  }, []);

  return { modelReady, modelFailed, translateSentence };
}
