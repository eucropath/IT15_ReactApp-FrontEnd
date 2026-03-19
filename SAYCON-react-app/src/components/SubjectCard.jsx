import { useState, useEffect } from 'react';

export default function SubjectCard({ subject, onClick, isStudent = false, onAddSubject, onRemoveSubject }) {
  const [isSelected, setIsSelected] = useState(false);

  useEffect(() => {
    const selectedSubjectsJSON = localStorage.getItem('student_selected_subjects');
    const selectedSubjects = selectedSubjectsJSON ? JSON.parse(selectedSubjectsJSON) : [];
    const currentUserId = JSON.parse(localStorage.getItem('auth_user') || '{}').id;
    const userSubjectsKey = `user_${currentUserId}_subjects`;
    const userSubjects = localStorage.getItem(userSubjectsKey) ? JSON.parse(localStorage.getItem(userSubjectsKey)) : [];
    setIsSelected(userSubjects.some(s => s.id === subject.id));
  }, [subject.id]);

  const termClass = {
    "Per Semester": "badge-semester",
    "Per Term": "badge-term",
    "Both": "badge-both",
  }[subject.term] || "badge-semester";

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
    <div onClick={onClick} style={{
      background: isSelected ? "rgba(124,92,252,0.1)" : "var(--surface)", 
      border: isSelected ? "2px solid var(--accent2)" : "1px solid var(--border)",
      borderRadius: "var(--radius)", padding: "20px", cursor: "pointer",
      transition: "all 0.2s", position: "relative", overflow: "hidden"
    }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent2)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = isSelected ? "var(--accent2)" : "var(--border)"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      {isSelected && <div style={{ position: "absolute", top: 8, right: 8, color: "var(--accent2)", fontSize: "16px" }}>✓</div>}
      
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 800, color: "var(--accent2)" }}>{subject.code}</span>
        <span className={`badge ${termClass}`}>{subject.term}</span>
      </div>
      <div style={{ fontSize: "14px", fontWeight: 500, marginBottom: "10px", lineHeight: 1.4 }}>{subject.title}</div>
      <div style={{ display: "flex", gap: "14px", fontSize: "12px", color: "var(--muted)", marginBottom: "12px", flexWrap: "wrap" }}>
        <span>📋 {subject.program}</span>
        <span>🔢 {subject.units} units</span>
        {subject.prerequisites && subject.prerequisites.length > 0 && <span style={{ color: "var(--yellow)" }}>⚠ Has Pre-reqs</span>}
      </div>
      
      {isStudent && (
        <button 
          onClick={handleToggleSubject}
          style={{
            width: "100%", padding: "8px 12px", fontSize: "13px", fontWeight: 600,
            border: "none", borderRadius: "6px", cursor: "pointer", transition: "all 0.2s",
            background: isSelected ? "var(--accent2)" : "var(--accent)",
            color: "white", marginTop: "4px"
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = "0.9"; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = "1"; }}
        >
          {isSelected ? "✓ Added to Subjects" : "+ Add Subject"}
        </button>
      )}
    </div>
  );
}