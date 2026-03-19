import { useState, useEffect } from 'react';

export default function SubjectDetails({ subject, onClose, isStudent = false, onAddSubject, onRemoveSubject }) {
  const [isSelected, setIsSelected] = useState(false);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
    const userSubjectsKey = `user_${currentUser.id}_subjects`;
    const userSubjects = localStorage.getItem(userSubjectsKey) ? JSON.parse(localStorage.getItem(userSubjectsKey)) : [];
    setIsSelected(userSubjects.some(s => s.id === subject.id));
  }, [subject.id]);

  if (!subject) return null;

  const termClass = {
    "Per Semester": "badge-semester",
    "Per Term": "badge-term",
    "Both": "badge-both",
  }[subject.term];

  const handleToggleSubject = (e) => {
    e.stopPropagation();
    const currentUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
    const userSubjectsKey = `user_${currentUser.id}_subjects`;
    const userSubjects = localStorage.getItem(userSubjectsKey) ? JSON.parse(localStorage.getItem(userSubjectsKey)) : [];
    
    if (isSelected) {
      const updatedSubjects = userSubjects.filter(s => s.id !== subject.id);
      localStorage.setItem(userSubjectsKey, JSON.stringify(updatedSubjects));
      onRemoveSubject && onRemoveSubject(subject);
    } else {
      userSubjects.push(subject);
      localStorage.setItem(userSubjectsKey, JSON.stringify(userSubjects));
      onAddSubject && onAddSubject(subject);
    }
    setIsSelected(!isSelected);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100, padding: "var(--spacing-md)" }}
      onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "var(--surface)", borderRadius: "var(--radius)", padding: "var(--spacing-xl)",
        width: "100%", maxWidth: "520px", maxHeight: "90vh", overflowY: "auto", border: "1px solid var(--border)",
        animation: "fadeUp 0.2s ease",
      }}>
        <style>{`@keyframes fadeUp { from { transform: translateY(20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`}</style>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
          <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(24px, 6vw, 32px)", fontWeight: 800, color: "var(--accent2)" }}>{subject.code}</span>
          <button onClick={onClose} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--muted)", borderRadius: "6px", padding: "5px 12px", fontSize: "12px", cursor: "pointer", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent2)"; e.currentTarget.style.color = "var(--accent2)"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--muted)"; }}
          >✕</button>
        </div>

        <h2 style={{ fontSize: "17px", fontWeight: 600, marginBottom: "8px" }}>{subject.title}</h2>
        <span className={`badge ${termClass}`} style={{ marginBottom: "var(--spacing-lg)", display: "inline-block" }}>{subject.term}</span>

        <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: 1.7, marginBottom: "var(--spacing-lg)", marginTop: "12px" }}>{subject.description}</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "var(--spacing-md)", marginBottom: "var(--spacing-lg)" }}>
          {[["Units", subject.units], ["Semester", subject.semester], ["Program", subject.program]].map(([l, v]) => (
            <div key={l} style={{ background: "var(--surface2)", borderRadius: "8px", padding: "var(--spacing-md)", border: "1px solid var(--border)" }}>
              <div style={{ fontSize: "11px", color: "var(--muted)", marginBottom: "4px", textTransform: "uppercase", fontWeight: 600 }}>{l}</div>
              <div style={{ fontWeight: 600, fontSize: "14px" }}>{v}</div>
            </div>
          ))}
        </div>

        {[["Pre-requisites", subject.prerequisites], ["Co-requisites", subject.corequisites]].map(([label, list]) => (
          <div key={label} style={{ marginBottom: "var(--spacing-md)" }}>
            <div style={{ fontSize: "12px", color: "var(--muted)", marginBottom: "8px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
            {!list || list.length === 0
              ? <span style={{ fontSize: "13px", color: "var(--muted)", fontStyle: "italic" }}>None</span>
              : <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {list.map(code => <span key={code} style={{ background: "rgba(124,92,252,0.15)", color: "var(--accent2)", border: "1px solid rgba(124,92,252,0.3)", borderRadius: "6px", padding: "4px 10px", fontSize: "12px", fontWeight: 600 }}>{code}</span>)}
                </div>
            }
          </div>
        ))}

        {isStudent && (
          <button 
            onClick={handleToggleSubject}
            style={{
              width: "100%", padding: "12px", marginTop: "var(--spacing-lg)", fontSize: "14px", fontWeight: 600,
              border: "none", borderRadius: "6px", cursor: "pointer", transition: "all 0.2s",
              background: isSelected ? "var(--accent2)" : "var(--accent)",
              color: "white"
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = "0.9"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}
          >
            {isSelected ? "✓ Remove from My Subjects" : "+ Add to My Subjects"}
          </button>
        )}
      </div>
    </div>
  );
}