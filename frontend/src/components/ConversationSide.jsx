import { useRef, useState, useEffect } from "react";
import { splitIntoSpans } from "../lib/langId";
import { translateSpan } from "../lib/translate";

const LANG_LABELS = { hi: "hi-IN", en: "en-IN" };

export default function ConversationSide({
  side,
  label,
  lang, // "hi" or "en"
  onTranslatedOut, // (text) => void — call when this side produces a translation for the other side
  incomingText, // translated text arriving from the other side
}) {
  const [listening, setListening] = useState(false);
  const [liveText, setLiveText] = useState("");
  const [finalText, setFinalText] = useState("");
  const [status, setStatus] = useState(""); // e.g. "Didn't catch that — try again"
  const recognitionRef = useRef(null);

  const otherLang = lang === "hi" ? "en" : "hi";

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatus("Speech recognition isn't supported in this browser — use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = LANG_LABELS[lang];
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = async (event) => {
      let interim = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) final += transcript;
        else interim += transcript;
      }
      setLiveText(interim);

      if (final.trim()) {
        setFinalText((prev) => (prev ? prev + " " + final : final));
        setStatus("Translating…");
        try {
          const spans = splitIntoSpans(final);
          const translatedParts = await Promise.all(
            spans.map((s) => translateSpan(s.text, s.lang, otherLang))
          );
          onTranslatedOut(translatedParts.join(" "));
          setStatus("");
        } catch {
          setStatus("Couldn't translate that line — try again.");
        }
      }
    };

    recognition.onerror = (e) => {
      if (e.error === "no-speech") {
        setStatus("Didn't catch that — try again.");
      } else {
        console.error("STT error:", e.error);
        setStatus("Mic error — try again.");
      }
    };

    recognition.onend = () => setListening(false);

    recognition.start();
    recognitionRef.current = recognition;
    setListening(true);
    setStatus("");
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  // Speak the incoming (already-translated) text aloud, and show it on screen.
  useEffect(() => {
    if (!incomingText) return;
    const utter = new SpeechSynthesisUtterance(incomingText);
    utter.lang = LANG_LABELS[lang];
    window.speechSynthesis.speak(utter);
  }, [incomingText, lang]);

  return (
    <div className={`side side-${side}`}>
      <h3>{label}</h3>

      <button
        className={`mic-button ${listening ? "listening" : ""}`}
        onClick={listening ? stopListening : startListening}
      >
        {listening ? "⏹ Stop" : "🎤 Speak"}
      </button>

      {status && <p className="status">{status}</p>}
      {liveText && <p className="live">{liveText}</p>}

      <div className="transcript-block">
        <h4>You said</h4>
        <p>{finalText || "—"}</p>
      </div>

      <div className="transcript-block incoming">
        <h4>Translated for you</h4>
        <p>{incomingText || "—"}</p>
      </div>
    </div>
  );
}
