import Card from "../ui/Card";
import "./HowItWorks.css";

const STEPS = [
  { n: "01", title: "Speak", body: "Each person talks into their own mic, in their own language — mixed Hindi-English is fine." },
  { n: "02", title: "Transcribe", body: "Speech-to-text captures it live, right in the browser." },
  { n: "03", title: "Translate", body: "A small ML model running on-device translates each language span — no cloud call needed." },
  { n: "04", title: "Hear", body: "The translation is spoken back to the other person, completing the round trip." },
];

export default function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <h2>How it works</h2>
        <div className="steps-grid">
          {STEPS.map((step) => (
            <Card key={step.n} className="step-card">
              <span className="step-number">{step.n}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
