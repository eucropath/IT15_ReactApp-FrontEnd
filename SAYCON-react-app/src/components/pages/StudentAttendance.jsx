import { useState, useEffect } from "react";
import { fetchSubjects } from "../../services/api";
import useAsyncData from "../../hooks/useAsyncData";
import ErrorDisplay from "../common/ErrorDisplay";
import { SkeletonStatCard, SkeletonGrid } from "../common/Skeleton";


export default function StudentAttendance() {
  const [attendanceMarked, setAttendanceMarked] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const currentUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
  
  // Safety check: ensure user is logged in
  if (!currentUser.id) {
    return (
      <div style={{ padding: "var(--spacing-lg)", textAlign: "center" }}>
        <h2>Please log in to access attendance features</h2>
      </div>
    );
  }
  
  const userSubjectsKey = `user_${currentUser.id}_subjects`;
  const [studentSubjects, setStudentSubjects] = useState([]);

  // Fetch subjects with enhanced error handling
  const { data: subjects, loading, error, retry, isError } = useAsyncData(
    async () => {
      return await fetchSubjects();
    },
    []
  );

  // Load user data from localStorage
  useEffect(() => {
    try {
      const userSubjectsJSON = localStorage.getItem(userSubjectsKey);
      const userSubjects = userSubjectsJSON ? JSON.parse(userSubjectsJSON) : [];
      setStudentSubjects(userSubjects);

      const studentAttendance = JSON.parse(
        localStorage.getItem(`student_${currentUser.id}_attendance`) || '{}'
      );
      setAttendanceMarked(studentAttendance);
    } catch (err) {
      console.error('Error loading user data from localStorage:', err);
    }
  }, []);

  const handleMarkAttendance = (subjectId) => {
    const todayKey = `${subjectId}_${new Date().toISOString().split('T')[0]}`;

    if (attendanceMarked[todayKey]) {
      alert("You have already marked attendance for this subject today.");
      return;
    }

    const newAttendance = {
      ...attendanceMarked,
      [todayKey]: {
        markedAt: new Date().toISOString(),
        status: "present",
      },
    };

    setAttendanceMarked(newAttendance);
    localStorage.setItem(
      `student_${currentUser.id}_attendance`,
      JSON.stringify(newAttendance)
    );

    setSuccessMessage("✓ Attendance marked successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const getTodayAttendanceCount = () => {
    const today = new Date().toISOString().split('T')[0];
    return Object.keys(attendanceMarked).filter(key => key.includes(today)).length;
  };

  const filteredSubjects = studentSubjects.length > 0 && subjects
    ? subjects.filter(s => studentSubjects.some(selected => selected.id === s.id))
    : [];

  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <h1 style={{
        fontFamily: "var(--font-display)",
        fontSize: "28px",
        fontWeight: 800,
        marginBottom: "8px",
      }}>Attendance Mark</h1>
      <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "var(--spacing-xl)" }}>
        Track and mark your attendance for enrolled subjects
      </p>

      {successMessage && (
        <div style={{
          background: "rgba(62,207,142,0.15)",
          border: "1px solid rgba(62,207,142,0.3)",
          color: "var(--green)",
          padding: "12px 16px",
          borderRadius: "6px",
          marginBottom: "var(--spacing-lg)",
          animation: "slideDown 0.3s ease",
        }}>
          {successMessage}
        </div>
      )}

      {loading ? (
        <>
          <div style={{ marginBottom: "var(--spacing-xl)" }}>
            <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "12px" }}>
              Today's Attendance
            </h3>
            <SkeletonStatCard />
          </div>
          
          <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "16px" }}>
            Enrolled Subjects
          </h3>
          <SkeletonGrid count={3} />
        </>
      ) : isError ? (
        <ErrorDisplay 
          error={error} 
          onRetry={retry}
          isRetrying={loading}
          variant="card"
        />
      ) : (
        <>
          <div style={{
            background: "linear-gradient(135deg, rgba(79,142,247,0.1) 0%, rgba(124,92,252,0.1) 100%)",
            border: "1px solid rgba(79,142,247,0.2)",
            borderRadius: "var(--radius)",
            padding: "var(--spacing-lg)",
            marginBottom: "var(--spacing-xl)",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "18px",
                  fontWeight: 700,
                  marginBottom: "4px",
                  color: "var(--text)",
                }}>Today's Attendance</h2>
                <p style={{ color: "var(--muted)", fontSize: "13px", margin: 0 }}>
                  {getTodayAttendanceCount()} of {studentSubjects.length} subjects marked
                </p>
              </div>
              <div style={{
                fontSize: "36px",
                fontWeight: 800,
                color: "var(--accent)",
                fontFamily: "var(--font-display)",
              }}>
                {getTodayAttendanceCount()}/{studentSubjects.length}
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "16px" }}>
              Enrolled Subjects ({filteredSubjects.length})
            </h3>

            {filteredSubjects.length === 0 ? (
              <div style={{
                background: "var(--surface)",
                border: "2px dashed var(--border)",
                borderRadius: "var(--radius)",
                padding: "48px 24px",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "48px", marginBottom: "12px" }}>📚</div>
                <h3 style={{ fontSize: "16px", fontWeight: 600, marginBottom: "8px" }}>
                  No Subjects Enrolled
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "14px", margin: 0 }}>
                  You haven't enrolled in any subjects yet. Go to the Subjects page to start enrolling.
                </p>
              </div>
            ) : (
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
                gap: "16px",
              }}>
                {filteredSubjects.map(subject => {
                  const todayKey = `${subject.id}_${new Date().toISOString().split('T')[0]}`;
                  const isMarkedToday = !!attendanceMarked[todayKey];

                  return (
                    <div
                      key={subject.id}
                      style={{
                        background: isMarkedToday
                          ? "rgba(62,207,142,0.08)"
                          : "var(--surface)",
                        border: isMarkedToday
                          ? "1px solid rgba(62,207,142,0.3)"
                          : "1px solid var(--border)",
                        borderRadius: "var(--radius)",
                        padding: "20px",
                        transition: "all 0.3s ease",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        marginBottom: "12px",
                      }}>
                        <div>
                          <h3 style={{
                            fontWeight: 700,
                            fontSize: "16px",
                            color: "var(--text)",
                            margin: "0 0 4px 0",
                            fontFamily: "var(--font-display)",
                          }}>
                            {subject.code}
                          </h3>
                          <p style={{
                            fontSize: "13px",
                            color: "var(--muted)",
                            margin: 0,
                          }}>
                            {subject.title || 'No title'}
                          </p>
                        </div>
                        {isMarkedToday && (
                          <div style={{
                            background: "rgba(62,207,142,0.2)",
                            color: "var(--green)",
                            fontSize: "11px",
                            fontWeight: 700,
                            padding: "6px 10px",
                            borderRadius: "4px",
                          }}>
                            ✓ Present
                          </div>
                        )}
                      </div>

                      {subject.description && (
                        <p style={{
                          fontSize: "12px",
                          color: "var(--muted)",
                          marginBottom: "12px",
                          lineHeight: 1.5,
                          flex: 1,
                        }}>
                          {subject.description}
                        </p>
                      )}

                      <div style={{
                        background: "var(--surface2)",
                        borderRadius: "6px",
                        padding: "12px",
                        marginBottom: "12px",
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "12px",
                        fontSize: "11px",
                      }}>
                        <div>
                          <p style={{ color: "var(--muted)", margin: "0 0 4px 0" }}>Units</p>
                          <p style={{ color: "var(--text)", fontWeight: 600, margin: 0 }}>
                            {subject.units || 'N/A'}
                          </p>
                        </div>
                        <div>
                          <p style={{ color: "var(--muted)", margin: "0 0 4px 0" }}>Program</p>
                          <p style={{ color: "var(--text)", fontWeight: 600, margin: 0 }}>
                            {subject.program || 'N/A'}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleMarkAttendance(subject.id)}
                        disabled={isMarkedToday}
                        style={{
                          background: isMarkedToday ? "rgba(62,207,142,0.15)" : "var(--accent)",
                          color: isMarkedToday ? "var(--green)" : "#fff",
                          border: isMarkedToday ? "1px solid rgba(62,207,142,0.3)" : "none",
                          borderRadius: "6px",
                          padding: "10px 16px",
                          fontSize: "13px",
                          fontWeight: 600,
                          cursor: isMarkedToday ? "not-allowed" : "pointer",
                          width: "100%",
                          transition: "all 0.2s",
                          opacity: isMarkedToday ? 0.7 : 1,
                        }}
                      >
                        {isMarkedToday
                          ? "✓ Marked"
                          : "Mark Attendance"}
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      <style>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
