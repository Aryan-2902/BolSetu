import Card from "../ui/Card";
import "./ProblemSection.css";

export default function ProblemSection() {
  return (
    <section className="section">
      <div className="container">
        <h2>The problem</h2>
        <p className="section-lead">
          India has 22+ official languages, and real conversations constantly
          code-switch mid-sentence. Most translation apps assume clean,
          single-language, typed input — so they break down exactly where
          people need them most.
        </p>
        <div className="problem-grid">
          <Card>
            <h3>Migrant workers</h3>
            <p>Negotiating wages and terms with an employer in another state.</p>
          </Card>
          <Card>
            <h3>Street vendors</h3>
            <p>Bargaining with a tourist or customer who speaks a different language.</p>
          </Card>
          <Card>
            <h3>Landlords &amp; tenants</h3>
            <p>Agreeing on terms without a shared language — or a typed form.</p>
          </Card>
        </div>
      </div>
    </section>
  );
}
