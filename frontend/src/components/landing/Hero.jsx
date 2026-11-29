import { Link } from "react-router-dom";
import Button from "../ui/Button";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <p className="hero-eyebrow">India Runs on Voice — Scaler x Wispr Hackathon</p>
        <h1>
          Speak your language.
          <br />
          <span className="hero-highlight">They hear theirs.</span>
        </h1>
        <p className="hero-sub">
          BolSetu is a two-party, voice-first translator built for conversations
          that mix Hindi and English mid-sentence — the way people actually talk,
          not the way translation apps expect them to type.
        </p>
        <div className="hero-actions">
          <Link to="/app">
            <Button variant="primary">Try the live demo</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
