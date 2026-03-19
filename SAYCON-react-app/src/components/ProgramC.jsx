export default function ProgramCard({ program, onClick }) {
  const statusClass = {
    "Active": "badge-active",
    "Phased Out": "badge-phased",
    "Under Review": "badge-review",
  }[program.status] || "badge-active";

  return (
    <div onClick={onClick} style={{
      background: "var(--surface)", border: "1px solid var(--border)",
      borderRadius: "var(--radius)", padding: "22px", cursor: "pointer",
      transition: "all 0.2s", position: "relative", overflow: "hidden",
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "12px" }}>
        <span style={{
          fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "22px",
          color: "var(--accent)", letterSpacing: "-0.02em",
        }}>{program.code}</span>
        <span className={`badge ${statusClass}`}>{program.status}</span>
      </div>
      <div style={{ fontSize: "14px", fontWeight: 500, marginBottom: "12px", lineHeight: 1.4 }}>{program.name}</div>
      <div style={{ display: "flex", gap: "16px", fontSize: "12px", color: "var(--muted)" }}>
        <span>🎓 {program.type}</span>
        <span>⏱ {program.duration}</span>
        <span>📚 {program.totalUnits} units</span>
      </div>
    </div>
  );
}