import { useCallback, useEffect, useState } from "react";
import Card from "../ui/Card";
import MicButton from "./MicButton";
import TranscriptBlock from "./TranscriptBlock";
import StatusBanner from "./StatusBanner";
import { useSpeechRecognition } from "../../hooks/useSpeechRecognition";
import { useSpeechSynthesis } from "../../hooks/useSpeechSynthesis";
import "./SpeakerPanel.css";

const LANG_LABELS = { hi: "hi-IN", en: "en-IN" };

export default function SpeakerPanel({
  side, // "a" | "b"
  label,
  lang, // "hi" | "en"
  otherLang,
  translateSentence,
  incomingText, // translated text arriving from the other panel
  onTranslatedOut, // (text) => void — send our translation to the other panel
}) {
  const [finalText, setFinalText] = useState("");
  const [status, setStatus] = useState("");

  const handleFinalResult = useCallback(
    async (text) => {
      setFinalText((prev) => (prev ? `${prev} ${text}` : text));
      setStatus("Translating…");
      try {
        const translated = await translateSentence(text, lang, otherLang);
        onTranslatedOut(translated);
        setStatus("");
      } catch {
        setStatus("Couldn't translate that line — try again.");
      }
    },
    [lang, otherLang, translateSentence, onTranslatedOut]
  );

  const recognition = useSpeechRecognition({
    lang: LANG_LABELS[lang],
    onFinalResult: handleFinalResult,
  });

  const synthesis = useSpeechSynthesis({
    lang: LANG_LABELS[lang],
    onBeforeSpeak: recognition.pause,
    onAfterSpeak: recognition.resume,
  });

  // Speak whatever new translated text arrives from the other side.
  useEffect(() => {
    if (incomingText) synthesis.speak(incomingText);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [incomingText]);

  return (
    <Card accent={side} className={`speaker-panel speaker-panel-${side}`}>
      <h3>{label}</h3>

      <MicButton
        side={side}
        listening={recognition.listening}
        onClick={recognition.listening ? recognition.stop : recognition.start}
      />

      <StatusBanner
        text={recognition.error || status}
        tone={recognition.error ? "warn" : "info"}
      />
      {recognition.liveText && <p className="live-text">{recognition.liveText}</p>}

      <TranscriptBlock label="You said" text={finalText} />
      <TranscriptBlock label="Translated for you" text={incomingText} highlight />
    </Card>
  );
}
