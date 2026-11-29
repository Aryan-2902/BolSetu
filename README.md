# BolSetu

A two-party, voice-first, code-switched translator for India's street-level
economy — built for the Scaler x Wispr "India Runs on Voice" hackathon.

## Structure

```
frontend/
  src/
    pages/            LandingPage, ConversationPage — routed by react-router
    components/
      landing/         Hero, ProblemSection, HowItWorks, DemoScenarios
      layout/           Header, Footer
      conversation/     SpeakerPanel, MicButton, TranscriptBlock, StatusBanner
      ui/               Button, Card (shared primitives)
    hooks/
      useSpeechRecognition.js   STT wrapper — exposes pause()/resume()
      useSpeechSynthesis.js     TTS wrapper — pauses the mic while speaking
      useTranslator.js          Loads the on-device model, exposes translateSentence()
    lib/
      langId.js         Splits code-switched sentences into language spans
      translate.js      On-device translation (Transformers.js) + cloud fallback
    styles/
      variables.css      Color/spacing/type-scale design tokens
      global.css         Base resets

backend/
  src/
    routes/translate.route.js
    controllers/translate.controller.js
    services/dictionary.service.js   Fallback phrase dictionary — swap for a real API later
    server.js
```

## Setup

Open two terminals.

**Terminal 1 — backend (fallback server):**
```
cd backend
npm install
npm start
```
Runs on http://localhost:3001

**Terminal 2 — frontend:**
```
cd frontend
npm install
npm run dev
```
Opens on http://localhost:5173 (Vite will print the exact URL) — go to `/`
for the landing page, or `/app` directly for the conversation screen.

The frontend works even if the backend isn't running — the backend is
only hit if the on-device model fails. Start it anyway for the demo so
the fallback path never breaks on stage.

## How it works

1. On the landing page, "Try it" / "Try the live demo" links to `/app`.
2. Each speaker taps their own "Speak" button and talks in their own
   language (currently scoped to Hindi ↔ English).
3. The browser's Web Speech API transcribes it live (`useSpeechRecognition`).
4. `lib/langId.js` splits the sentence into language-tagged spans
   (handles code-switching, e.g. "mujhe office jana hai but traffic
   bahut hai").
5. `lib/translate.js` translates each span using a quantized NLLB-200
   model running in-browser via Transformers.js. If that model fails
   to load or a translation call times out (3s), it falls back to the
   Express backend's dictionary.
6. The translation is shown on screen and spoken aloud to the other
   speaker via `useSpeechSynthesis` — which automatically pauses that
   side's mic while speaking, so it doesn't pick up and re-transcribe
   its own audio output (the feedback-loop bug from earlier testing).

## Known rough edges to test before the demo

- First load of the translation model can take a while depending on
  connection — the conversation page shows a "Loading on-device
  translator…" message while this happens. Pre-load it on the demo
  machine before you go on stage.
- Web Speech API works best in Chrome. Test on the actual demo browser
  ahead of time.
- The language-ID word list in `lib/langId.js` is a starting set of
  common romanized Hindi words — add words you actually use in your
  demo script so spans get tagged correctly.
- The backend fallback dictionary (`backend/src/services/dictionary.service.js`)
  only covers a handful of phrases — extend it or wire in a real
  translation API key if you want broader fallback coverage.
