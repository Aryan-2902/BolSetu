import { useState } from "react";
import SpeakerPanel from "../components/conversation/SpeakerPanel";
import { useTranslator } from "../hooks/useTranslator";
import "./ConversationPage.css";

export default function ConversationPage() {
  const { modelReady, modelFailed, translateSentence } = useTranslator();
  const [incomingForA, setIncomingForA] = useState("");
  const [incomingForB, setIncomingForB] = useState("");

  return (
    <section className="conversation-page">
      <div className="container">
        <div className="conversation-status">
          {!modelReady && !modelFailed && (
            <p className="model-status">Loading on-device translator…</p>
          )}
          {modelFailed && (
            <p className="model-status model-status-warn">
              On-device model unavailable — using cloud fallback.
            </p>
          )}
        </div>

        <div className="conversation-grid">
          <SpeakerPanel
            side="a"
            label="Speaker A — Hindi"
            lang="hi"
            otherLang="en"
            translateSentence={translateSentence}
            incomingText={incomingForA}
            onTranslatedOut={setIncomingForB}
          />
          <SpeakerPanel
            side="b"
            label="Speaker B — English"
            lang="en"
            otherLang="hi"
            translateSentence={translateSentence}
            incomingText={incomingForB}
            onTranslatedOut={setIncomingForA}
          />
        </div>
      </div>
    </section>
  );
}
