import { useState, useEffect } from "react";
import { fetchPrograms } from "../services/api";
import ProgramCard from "../components/ProgramC";//
import ProgramDetails from "./ProgramDetails";
import FilterBar from "./FilterBar";
import { SkeletonGrid } from "./common/Skeleton";

export default function ProgramList() {
  const [loading, setLoading] = useState(true);
  const [programs, setPrograms] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    const loadPrograms = async () => {
      try {
        const programsData = await fetchPrograms();
        setPrograms(programsData);
      } catch (error) {
        console.error('Failed to fetch programs:', error);
        setPrograms([]);
      } finally {
        setLoading(false);
      }
    };
    loadPrograms();
  }, []);

  const filtered = programs.filter(p => {
    const matchSearch = p.code.toLowerCase().includes(search.toLowerCase()) || p.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = !statusFilter || p.status === statusFilter;
    const matchType = !typeFilter || p.type === typeFilter;
    return matchSearch && matchStatus && matchType;
  });

  const filterConfig = [
    { key: "search", type: "text", placeholder: "Search by code or name…", value: search },
    { key: "status", type: "select", placeholder: "All Statuses", value: statusFilter, options: ["Active", "Phased Out", "Under Review"] },
    { key: "type",   type: "select", placeholder: "All Types", value: typeFilter, options: ["Bachelor's", "Diploma"] },
  ];

  const handleFilterChange = (key, val) => {
    if (key === "search") setSearch(val);
    if (key === "status") setStatusFilter(val);
    if (key === "type")   setTypeFilter(val);
  };

  if (loading) return <SkeletonGrid count={6} />;

  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 800 }}>Programs</h1>
        <button onClick={() => setShowAddModal(true)} style={{
          background: "var(--accent)", color: "#fff", border: "none",
          borderRadius: "8px", padding: "10px 20px", fontWeight: 600, fontSize: "13px",
        }}>+ Add Program</button>
      </div>
      <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "var(--spacing-xl)" }}>{filtered.length} of {programs.length} programs</p>

      <FilterBar filters={filterConfig} onChange={handleFilterChange} />

      <div className="grid-responsive">
        {filtered.map(p => <ProgramCard key={p.id} program={p} onClick={() => setSelected(p)} />)}
        {filtered.length === 0 && <p style={{ color: "var(--muted)", fontSize: "14px" }}>No programs match your filters.</p>}
      </div>

      {selected && <ProgramDetails program={selected} onClose={() => setSelected(null)} />}

      {/* Add/Edit Modal (Design Only) */}
      {showAddModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 200 }}
          onClick={() => setShowAddModal(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: "var(--surface)", borderRadius: "var(--radius)", padding: "36px", width: "480px", border: "1px solid var(--border)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: 700, marginBottom: "24px" }}>Add New Program</h2>
            {["Program Code", "Program Name", "Duration"].map(label => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontSize: "12px", color: "var(--muted)", display: "block", marginBottom: "6px" }}>{label}</label>
                <input placeholder={label} className="input-field" />
              </div>
            ))}
            <div style={{ marginBottom: "24px" }}>
              <label style={{ fontSize: "12px", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Status</label>
              <select className="input-field">
                <option>Active</option><option>Phased Out</option><option>Under Review</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button onClick={() => setShowAddModal(false)} style={{ background: "transparent", border: "1px solid var(--border)", color: "var(--muted)", borderRadius: "8px", padding: "10px 20px", fontSize: "13px" }}>Cancel</button>
              <button style={{ background: "var(--accent)", color: "#fff", border: "none", borderRadius: "8px", padding: "10px 20px", fontWeight: 600, fontSize: "13px" }}>Save Program</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}