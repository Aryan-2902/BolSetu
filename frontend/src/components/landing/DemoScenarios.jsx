import { Link } from "react-router-dom";
import Card from "../ui/Card";
import Button from "../ui/Button";
import "./DemoScenarios.css";

const SCENARIOS = [
  {
    title: "Migrant worker ↔ Employer",
    example: "“mujhe office jana hai but traffic bahut hai”",
  },
  {
    title: "Vendor ↔ Tourist",
    example: "“kitna hai yeh?” ↔ “how much for two?”",
  },
  {
    title: "Landlord ↔ Tenant",
    example: "“rent kab tak dena hai?”",
  },
];

export default function DemoScenarios() {
  return (
    <section className="section">
      <div className="container">
        <h2>Try a scenario</h2>
        <p className="section-lead">
          Scoped to Hindi ↔ English for this demo. Open the app and try one of these.
        </p>
        <div className="scenario-grid">
          {SCENARIOS.map((s) => (
            <Card key={s.title}>
              <h3>{s.title}</h3>
              <p className="scenario-example">{s.example}</p>
            </Card>
          ))}
        </div>
        <div className="scenario-cta">
          <Link to="/app">
            <Button variant="primary">Open the conversation screen</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
