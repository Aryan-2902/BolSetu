import "./Card.css";

export default function Card({ children, accent, className = "", ...props }) {
  return (
    <div
      className={`card ${accent ? `card-accent-${accent}` : ""} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
