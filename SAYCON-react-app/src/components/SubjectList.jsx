import { useState, useEffect } from "react";
import { fetchSubjects } from "../services/api";
import SubjectCard from "./SubjectCard";
import SubjectDetails from "./SubjectDetails";
import FilterBar from "./FilterBar";
import { SkeletonGrid } from "./common/Skeleton";

export default function SubjectList() {
  const [loading, setLoading] = useState(true);
  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");
  const [semFilter, setSemFilter] = useState("");
  const [unitsFilter, setUnitsFilter] = useState("");
  const [prereqFilter, setPrereqFilter] = useState("");
  const [programFilter, setProgramFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const currentUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
  const isStudent = currentUser.role === 'student';

  useEffect(() => {
    const loadSubjects = async () => {
      try {
        const subjectsData = await fetchSubjects();
        setSubjects(subjectsData);
      } catch (error) {
        console.error('Failed to fetch subjects:', error);
        setSubjects([]);
      } finally {
        setLoading(false);
      }
    };
    loadSubjects();
  }, []);

  const programs = [...new Set(subjects.map(s => s.program))];

  const filtered = subjects.filter(s => {
    const matchSearch = s.code.toLowerCase().includes(search.toLowerCase()) || s.title.toLowerCase().includes(search.toLowerCase());
    const matchSem = !semFilter || s.semester === semFilter || s.term === semFilter;
    const matchUnits = !unitsFilter || String(s.units) === unitsFilter;
    const matchPrereq = !prereqFilter || (prereqFilter === "With" ? (s.prerequisites && s.prerequisites.length > 0) : (!s.prerequisites || s.prerequisites.length === 0));
    const matchProgram = !programFilter || s.program === programFilter;
    return matchSearch && matchSem && matchUnits && matchPrereq && matchProgram;
  });

  const filterConfig = [
    { key: "search", type: "text", placeholder: "Search by code or title…", value: search },
    { key: "sem", type: "select", placeholder: "All Semesters", value: semFilter, options: ["1st Semester", "2nd Semester", "Both"] },
    { key: "units", type: "select", placeholder: "All Units", value: unitsFilter, options: ["1", "2", "3", "4", "5"] },
    { key: "prereq", type: "select", placeholder: "Pre-requisites", value: prereqFilter, options: ["With", "Without"] },
    { key: "program", type: "select", placeholder: "All Programs", value: programFilter, options: programs },
  ];

  const handleChange = (key, val) => {
    if (key === "search") setSearch(val);
    if (key === "sem") setSemFilter(val);
    if (key === "units") setUnitsFilter(val);
    if (key === "prereq") setPrereqFilter(val);
    if (key === "program") setProgramFilter(val);
  };

  const handleAddSubject = (subject) => {
    if (isStudent) {
      setSuccessMessage(`✓ Added "${subject.code}" to your subjects`);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleRemoveSubject = (subject) => {
    if (isStudent) {
      setSuccessMessage(`✓ Removed "${subject.code}" from your subjects`);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  if (loading) return <SkeletonGrid count={8} />;

  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 800, marginBottom: "8px" }}>Subjects</h1>
      <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "var(--spacing-xl)" }}>
        {filtered.length} of {subjects.length} subjects
        {isStudent && " • Click on a subject or use the button to add it to your selection"}
      </p>

      {successMessage && (
        <div style={{
          background: "rgba(62,207,142,0.15)", border: "1px solid rgba(62,207,142,0.3)",
          color: "var(--green)", padding: "12px 16px", borderRadius: "6px", marginBottom: "var(--spacing-lg)",
          animation: "slideDown 0.3s ease"
        }}>
          <style>{`@keyframes slideDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
          {successMessage}
        </div>
      )}

      <FilterBar filters={filterConfig} onChange={handleChange} />

      <div className="grid-responsive">
        {filtered.map(s => <SubjectCard key={s.id} subject={s} onClick={() => setSelected(s)} isStudent={isStudent} onAddSubject={handleAddSubject} onRemoveSubject={handleRemoveSubject} />)}
        {filtered.length === 0 && <p style={{ color: "var(--muted)", fontSize: "14px" }}>No subjects match your filters.</p>}
      </div>

      {selected && <SubjectDetails subject={selected} onClose={() => setSelected(null)} isStudent={isStudent} onAddSubject={handleAddSubject} onRemoveSubject={handleRemoveSubject} />}
    </div>
  );
}