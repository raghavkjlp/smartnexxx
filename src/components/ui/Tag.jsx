export default function Tag({ children }) {
  return (
    <div
      style={{
        display: "inline-flex", alignItems: "center", gap: 8,
        background: "rgba(0,212,255,0.07)",
        border: "1px solid rgba(0,212,255,0.22)",
        borderRadius: 100, padding: "7px 18px",
        fontSize: 12, color: "#00d4ff", fontWeight: 600,
        letterSpacing: "0.06em", textTransform: "uppercase",
        marginBottom: 16,
      }}
    >
      <span
        style={{
          width: 6, height: 6, background: "#00d4ff",
          borderRadius: "50%", boxShadow: "0 0 8px #00d4ff",
          display: "inline-block",
        }}
      />
      {children}
    </div>
  );
}
