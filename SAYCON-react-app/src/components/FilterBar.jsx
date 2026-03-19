export default function FilterBar({ filters, onChange }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "var(--spacing-md)",
      marginBottom: "var(--spacing-lg)"
    }}>
      {filters.map(f => (
        <div key={f.key} style={{ width: "100%" }}>
          {f.type === "text" && (
            <input
              placeholder={f.placeholder}
              value={f.value}
              onChange={e => onChange(f.key, e.target.value)}
              className="input-field"
              style={{ width: "100%" }}
            />
          )}
          {f.type === "select" && (
            <select
              value={f.value}
              onChange={e => onChange(f.key, e.target.value)}
              className="input-field"
              style={{ width: "100%" }}
            >
              <option value="">{f.placeholder}</option>
              {f.options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
          )}
        </div>
      ))}
    </div>
  );
}