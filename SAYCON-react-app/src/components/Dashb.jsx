import { programs, subjects } from "../data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";

const StatCard = ({ label, value, color = "var(--accent)" }) => (
  <div style={{
    background: "var(--surface)", border: "1px solid var(--border)",
    borderRadius: "var(--radius)", padding: "24px",
    borderTop: `3px solid ${color}`,
  }}>
    <div style={{ fontSize: "32px", fontWeight: 800, fontFamily: "var(--font-display)", color }}>{value}</div>
    <div style={{ fontSize: "13px", color: "var(--muted)", marginTop: "6px" }}>{label}</div>
  </div>
);

export default function Dashboard() {
  const totalPrograms = programs.length;
  const totalSubjects = subjects.length;
  const activePrograms = programs.filter(p => p.status === "Active").length;
  const inactivePrograms = totalPrograms - activePrograms;
  const withPrereqs = subjects.filter(s => s.prerequisites.length > 0).length;

  const subjectsPerSemester = subjects.reduce((acc, s) => {
    acc[s.semester] = (acc[s.semester] || 0) + 1;
    return acc;
  }, {});
  const semesterData = Object.entries(subjectsPerSemester).map(([name, count]) => ({ name, count }));

  const statusData = [
    { name: "Active", value: programs.filter(p => p.status === "Active").length },
    { name: "Phased Out", value: programs.filter(p => p.status === "Phased Out").length },
    { name: "Under Review", value: programs.filter(p => p.status === "Under Review").length },
  ];
  const COLORS = ["#3ecf8e", "#f75f5f", "#f7c948"];

  const recentPrograms = [...programs].sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate)).slice(0, 3);
  const recentSubjects = [...subjects].sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate)).slice(0, 3);

  const tooltipStyle = { background: "#1a1e29", border: "1px solid #272c3a", borderRadius: "8px", color: "#eef0f6" };

  return (
    <div>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 800, marginBottom: "8px" }}>Dashboard</h1>
      <p style={{ color: "var(--muted)", marginBottom: "32px", fontSize: "14px" }}>Overview of all programs and subject offerings.</p>

      {/* Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px", marginBottom: "32px" }}>
        <StatCard label="Total Programs" value={totalPrograms} color="var(--accent)" />
        <StatCard label="Total Subjects" value={totalSubjects} color="var(--accent2)" />
        <StatCard label="Active Programs" value={activePrograms} color="var(--green)" />
        <StatCard label="Inactive/Review" value={inactivePrograms} color="var(--yellow)" />
        <StatCard label="Subjects w/ Pre-reqs" value={withPrereqs} color="var(--red)" />
      </div>

      {/* Charts Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "32px" }}>
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", marginBottom: "20px" }}>Subjects per Semester</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={semesterData}>
              <XAxis dataKey="name" tick={{ fill: "#7a82a0", fontSize: 11 }} />
              <YAxis tick={{ fill: "#7a82a0", fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="var(--accent)" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", marginBottom: "20px" }}>Program Status Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={statusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value" paddingAngle={3}>
                {statusData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: "12px", color: "var(--muted)" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recently Added */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
        {[{ title: "Recently Added Programs", items: recentPrograms, labelKey: "code", subKey: "name" },
          { title: "Recently Added Subjects", items: recentSubjects, labelKey: "code", subKey: "title" }
        ].map(({ title, items, labelKey, subKey }) => (
          <div key={title} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px" }}>
            <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", marginBottom: "16px" }}>{title}</h3>
            {items.map(item => (
              <div key={item.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "14px" }}>{item[labelKey]}</div>
                  <div style={{ fontSize: "12px", color: "var(--muted)", marginTop: "2px" }}>{item[subKey]}</div>
                </div>
                <div style={{ fontSize: "11px", color: "var(--muted)" }}>{item.addedDate}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}