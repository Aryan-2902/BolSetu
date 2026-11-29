export default function TranscriptBlock({ label, text, highlight = false }) {
  return (
    <div className={`transcript-block ${highlight ? "transcript-block-highlight" : ""}`}>
      <h4>{label}</h4>
      <p>{text || "—"}</p>
    </div>
  );
}
