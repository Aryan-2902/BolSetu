 import "./Button.css";

/**
 * variant: "primary" | "ghost" | "accent-a" | "accent-b" | "danger"
 */
export default function Button({
  children,
  variant = "primary",
  pulse = false,
  className = "",
  ...props
}) {
  return (
    <button
      className={`btn btn-${variant} ${pulse ? "btn-pulse" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
