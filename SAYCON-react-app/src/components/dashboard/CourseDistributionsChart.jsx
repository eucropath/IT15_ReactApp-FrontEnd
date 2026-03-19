import { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Legend, ResponsiveContainer, Tooltip } from "recharts";
import { fetchCourseDistribution } from "../../services/api";

const CourseDistributionsChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const distributionData = await fetchCourseDistribution();
        setData(distributionData);
      } catch (error) {
        console.error('Failed to fetch course distribution data:', error);
        // Fallback to mock data
        setData([
          { name: 'BSIT', value: 150 },
          { name: 'BSCS', value: 120 },
          { name: 'BSIS', value: 100 },
          { name: 'BSECE', value: 80 },
          { name: 'Others', value: 50 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const COLORS = ["#3ecf8e", "#f75f5f", "#f7c948", "#8884d8", "#82ca9d"];

  const tooltipStyle = { background: "#1a1e29", border: "1px solid #272c3a", borderRadius: "8px", color: "var(--text)" };

  if (loading) {
    return (
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px", height: "350px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        Loading chart...
      </div>
    );
  }

  return (
    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "24px" }}>
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", marginBottom: "20px" }}>Student Distribution Across Courses</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={100} dataKey="value" paddingAngle={3}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ fontSize: "12px", color: "var(--text)" }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CourseDistributionsChart;