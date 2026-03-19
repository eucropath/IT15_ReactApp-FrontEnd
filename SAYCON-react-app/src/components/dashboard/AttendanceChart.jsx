import { useState, useEffect } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { fetchAttendanceData } from "../../services/api";

const AttendanceChart = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const attendanceData = await fetchAttendanceData();
        setData(attendanceData);
      } catch (error) {
        console.error('Failed to fetch attendance data:', error);
        // Fallback to mock data
        setData([
          { day: 'Mon', attendance: 85 },
          { day: 'Tue', attendance: 90 },
          { day: 'Wed', attendance: 88 },
          { day: 'Thu', attendance: 92 },
          { day: 'Fri', attendance: 95 },
          { day: 'Sat', attendance: 70 },
          { day: 'Sun', attendance: 60 },
        ]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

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
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "15px", marginBottom: "20px" }}>Attendance Over School Days</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="day" tick={{ fill: "var(--text)", fontSize: 11 }} />
          <YAxis tick={{ fill: "var(--text)", fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} />
          <Line type="monotone" dataKey="attendance" stroke="var(--accent)" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AttendanceChart;