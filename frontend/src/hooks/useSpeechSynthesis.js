import { useCallback, useState } from "react";

/**
 * Wraps text-to-speech playback. Accepts onBeforeSpeak/onAfterSpeak
 * callbacks so the caller can pause/resume its own mic recognition
 * around playback — this is what prevents the mic from hearing (and
 * re-transcribing) its own device's speech output.
 */
export function useSpeechSynthesis({ lang, onBeforeSpeak, onAfterSpeak }) {
  const [speaking, setSpeaking] = useState(false);

  const speak = useCallback(
    (text) => {
      if (!text) return;
      onBeforeSpeak?.();
      setSpeaking(true);

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang;

      const finish = () => {
        setSpeaking(false);
        onAfterSpeak?.();
      };
      utter.onend = finish;
      utter.onerror = finish;

      window.speechSynthesis.speak(utter);
    },
    [lang, onBeforeSpeak, onAfterSpeak]
  );

  return { speak, speaking };
}
