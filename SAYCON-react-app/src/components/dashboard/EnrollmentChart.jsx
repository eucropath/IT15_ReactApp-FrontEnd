import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { fetchEnrollmentData } from "../../services/api";
import useAsyncData from "../../hooks/useAsyncData";

const EnrollmentChart = () => {
  const { data, loading, error } = useAsyncData(fetchEnrollmentData, []);

  const tooltipStyle = { background: "#1a1e29", border: "1px solid #272c3a", borderRadius: "8px", color: "var(--text)" };

  const chartData = error ? [
    { month: 'Jan', enrollments: 120 },
    { month: 'Feb', enrollments: 150 },
    { month: 'Mar', enrollments: 180 },
    { month: 'Apr', enrollments: 200 },
    { month: 'May', enrollments: 220 },
    { month: 'Jun', enrollments: 250 },
    { month: 'Jul', enrollments: 270 },
    { month: 'Aug', enrollments: 300 },
    { month: 'Sep', enrollments: 280 },
    { month: 'Oct', enrollments: 320 },
    { month: 'Nov', enrollments: 350 },
    { month: 'Dec', enrollments: 380 },
  ] : data;

  if (loading) {
    return (
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px", height: "350px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        Loading chart...
      </div>
    );
  }

  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px" }}>
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", marginBottom: "20px" }}>Monthly Enrollment Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="month" tick={{ fill: "var(--text)", fontSize: 11 }} />
          <YAxis tick={{ fill: "var(--text)", fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} />
          <Bar dataKey="enrollments" fill="var(--accent)" radius={[4,4,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default EnrollmentChart;