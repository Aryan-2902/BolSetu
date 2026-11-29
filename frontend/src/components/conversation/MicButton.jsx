import Button from "../ui/Button";

export default function MicButton({ side, listening, onClick }) {
  const variant = listening ? "danger" : side === "a" ? "accent-a" : "accent-b";
  return (
    <Button variant={variant} pulse={listening} onClick={onClick}>
      {listening ? "⏹ Stop" : "🎤 Speak"}
    </Button>
  );
}
