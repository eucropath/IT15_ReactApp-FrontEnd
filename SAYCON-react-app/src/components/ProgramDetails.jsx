import { subjects } from "../data/mockData";

export default function ProgramDetails({ program, onClose }) {
  if (!program) return null;

  const statusClass = {
    "Active": "badge-active",
    "Phased Out": "badge-phased",
    "Under Review": "badge-review",
  }[program.status];

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)",
      display: "flex", justifyContent: "flex-end", zIndex: 100,
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "clamp(100%, 520px, 100vw)", height: "100vh", background: "var(--surface)",
        borderLeft: "1px solid var(--border)", overflowY: "auto", padding: "var(--spacing-xl)",
        animation: "slideIn 0.25s ease",
      }}>
        <style>{`@keyframes slideIn { from { transform: translateX(40px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>

        <button onClick={onClose} style={{
          background: "transparent", border: "1px solid var(--border)", color: "var(--muted)",
          borderRadius: "6px", padding: "6px 14px", marginBottom: "var(--spacing-lg)", fontSize: "12px",
        }}>← Back</button>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 6vw, 36px)", fontWeight: 800, color: "var(--accent)" }}>{program.code}</span>
          <span className={`badge ${statusClass}`}>{program.status}</span>
        </div>
        <h2 style={{ fontSize: "17px", fontWeight: 600, marginBottom: "16px", lineHeight: 1.4 }}>{program.name}</h2>
        <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.7, marginBottom: "var(--spacing-lg)" }}>{program.description}</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "var(--spacing-md)", marginBottom: "var(--spacing-xl)" }}>
          {[["Type", program.type], ["Duration", program.duration], ["Total Units", program.totalUnits]].map(([label, val]) => (
            <div key={label} style={{ background: "var(--surface2)", borderRadius: "8px", padding: "var(--spacing-md)" }}>
              <div style={{ fontSize: "11px", color: "var(--muted)", marginBottom: "4px" }}>{label}</div>
              <div style={{ fontWeight: 600, fontSize: "14px" }}>{val}</div>
            </div>
          ))}
        </div>

        {program.yearLevels.length > 0 && (
          <>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", fontWeight: 700, marginBottom: "16px" }}>Subjects by Year Level</h3>
            {program.yearLevels.map(yl => {
              const yrSubjects = subjects.filter(s => yl.subjects.includes(s.code));
              return (
                <div key={yl.year} style={{ marginBottom: "var(--spacing-lg)" }}>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "var(--accent2)", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "8px" }}>{yl.year}</div>
                  {yrSubjects.length === 0 ? (
                    <div style={{ fontSize: "12px", color: "var(--muted)" }}>No subjects mapped yet.</div>
                  ) : yrSubjects.map(s => (
                    <div key={s.code} style={{ display: "flex", justifyContent: "space-between", padding: "8px 12px", background: "var(--surface2)", borderRadius: "6px", marginBottom: "6px" }}>
                      <span style={{ fontWeight: 600, fontSize: "13px" }}>{s.code}</span>
                      <span style={{ fontSize: "13px", color: "var(--muted)" }}>{s.title}</span>
                      <span style={{ fontSize: "12px", color: "var(--muted)" }}>{s.units}u</span>
                    </div>
                  ))}
                </div>
              );
            })}
          </>
        )}
      </div>
    </div>
  );
}