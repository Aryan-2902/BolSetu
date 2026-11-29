export default function StatusBanner({ text, tone = "info" }) {
  if (!text) return null;
  return <p className={`status-banner status-banner-${tone}`}>{text}</p>;
}
