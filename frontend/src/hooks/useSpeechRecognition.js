import { useRef, useState, useCallback, useEffect } from "react";

/**
 * Wraps the browser's Web Speech API for continuous speech-to-text.
 *
 * Exposes pause()/resume() so a TTS hook can mute this mic while
 * speaking — without that, the mic picks up its own device's audio
 * output and transcribes it back in, corrupting the transcript.
 */
export function useSpeechRecognition({ lang, onFinalResult }) {
  const [listening, setListening] = useState(false);
  const [liveText, setLiveText] = useState("");
  const [error, setError] = useState(null);

  const recognitionRef = useRef(null);
  const pausedRef = useRef(false);
  const wantsListeningRef = useRef(false);

  const buildRecognition = useCallback(() => {
    const SpeechRecognitionCtor =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognitionCtor) {
      setError("Speech recognition isn't supported in this browser — use Chrome.");
      return null;
    }

    const recognition = new SpeechRecognitionCtor();
    recognition.lang = lang;
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      if (pausedRef.current) return; // ignore anything heard while "paused" (TTS playing)

      let interim = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) final += transcript;
        else interim += transcript;
      }
      setLiveText(interim);
      if (final.trim()) onFinalResult(final.trim());
    };

    recognition.onerror = (e) => {
      if (e.error === "no-speech") {
        setError("Didn't catch that — try again.");
      } else if (e.error === "aborted") {
        // expected when we pause/stop intentionally — not a real error
      } else {
        setError("Mic error — try again.");
      }
    };

    // Auto-restart if the browser ends the session on its own (common
    // after ~60s of continuous listening), unless we meant to stop.
    recognition.onend = () => {
      setListening(false);
      if (wantsListeningRef.current && !pausedRef.current) {
        recognition.start();
        setListening(true);
      }
    };

    return recognition;
  }, [lang, onFinalResult]);

  const start = useCallback(() => {
    setError(null);
    const recognition = buildRecognition();
    if (!recognition) return;
    recognitionRef.current = recognition;
    wantsListeningRef.current = true;
    recognition.start();
    setListening(true);
  }, [buildRecognition]);

  const stop = useCallback(() => {
    wantsListeningRef.current = false;
    recognitionRef.current?.stop();
    setListening(false);
  }, []);

  // Mute: stop actually sending results, without tearing down the
  // recognizer, so we resume instantly when TTS finishes.
  const pause = useCallback(() => {
    pausedRef.current = true;
  }, []);

  const resume = useCallback(() => {
    pausedRef.current = false;
    setLiveText("");
  }, []);

  useEffect(() => () => recognitionRef.current?.stop(), []);

  return { listening, liveText, error, start, stop, pause, resume };
}
