import { useState, useEffect } from "react";
import { fetchPrograms, fetchSubjects } from "../../services/api";

export default function TeacherManagement() {
  const [activeTab, setActiveTab] = useState("programs");
  const [programs, setPrograms] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [appliedPrograms, setAppliedPrograms] = useState([]);
  const [appliedSubjects, setAppliedSubjects] = useState([]);
  const [attendanceData, setAttendanceData] = useState({});
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  const currentUser = JSON.parse(localStorage.getItem('auth_user') || '{}');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const prog = await fetchPrograms();
      const subj = await fetchSubjects();
      setPrograms(prog);
      setSubjects(subj);

      // Load teacher's applied programs from localStorage
      const teacherAppliedPrograms = JSON.parse(
        localStorage.getItem(`teacher_${currentUser.id}_applied_programs`) || '[]'
      );
      setAppliedPrograms(teacherAppliedPrograms);

      // Load teacher's applied subjects from localStorage
      const teacherApplied = JSON.parse(
        localStorage.getItem(`teacher_${currentUser.id}_applied_subjects`) || '[]'
      );
      setAppliedSubjects(teacherApplied);

      // Load attendance data
      const teacherAttendance = JSON.parse(
        localStorage.getItem(`teacher_${currentUser.id}_attendance`) || '{}'
      );
      setAttendanceData(teacherAttendance);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProgramSelect = (programCode) => {
    setSelectedProgram(programCode);
    setSelectedSubjects([]);
  };

  const handleApplyForProgram = (program) => {
    const alreadyApplied = appliedPrograms.find(p => p.id === program.id);
    if (alreadyApplied) {
      alert("You already applied for this program");
      return;
    }

    const newApplied = [...appliedPrograms, program];
    setAppliedPrograms(newApplied);
    localStorage.setItem(
      `teacher_${currentUser.id}_applied_programs`,
      JSON.stringify(newApplied)
    );
    setSuccessMessage(`✓ Applied for ${program.code}`);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleRemoveProgramApplication = (programId) => {
    if (confirm("Remove this program application?")) {
      const updated = appliedPrograms.filter(p => p.id !== programId);
      setAppliedPrograms(updated);
      localStorage.setItem(
        `teacher_${currentUser.id}_applied_programs`,
        JSON.stringify(updated)
      );
      setSuccessMessage("✓ Program application removed");
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const programSubjects = subjects.filter(s => s.program === selectedProgram);

  const handleApplyForSubject = (subject) => {
    const alreadyApplied = appliedSubjects.find(s => s.id === subject.id);
    if (alreadyApplied) {
      alert("You already applied for this subject");
      return;
    }

    const newApplied = [...appliedSubjects, subject];
    setAppliedSubjects(newApplied);
    localStorage.setItem(
      `teacher_${currentUser.id}_applied_subjects`,
      JSON.stringify(newApplied)
    );
    setSuccessMessage(`✓ Applied for ${subject.code}`);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleRemoveApplication = (subjectId) => {
    if (confirm("Remove this subject application?")) {
      const updated = appliedSubjects.filter(s => s.id !== subjectId);
      setAppliedSubjects(updated);
      localStorage.setItem(
        `teacher_${currentUser.id}_applied_subjects`,
        JSON.stringify(updated)
      );
      setSuccessMessage("✓ Application removed");
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleToggleAttendance = (subjectId, studentName, date) => {
    const key = `${subjectId}_${studentName}_${date}`;
    const newAttendance = {
      ...attendanceData,
      [key]: !attendanceData[key],
    };
    setAttendanceData(newAttendance);
    localStorage.setItem(
      `teacher_${currentUser.id}_attendance`,
      JSON.stringify(newAttendance)
    );
  };

  if (loading) return <div style={{ padding: "var(--spacing-lg)" }}>Loading...</div>;

  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <h1 style={{
        fontFamily: "var(--font-display)",
        fontSize: "28px",
        fontWeight: 800,
        marginBottom: "8px",
      }}>Teaching Management</h1>
      <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "var(--spacing-xl)" }}>
        Apply for subjects and manage attendance for your classes
      </p>

      {successMessage && (
        <div style={{
          background: "rgba(62,207,142,0.15)",
          border: "1px solid rgba(62,207,142,0.3)",
          color: "var(--green)",
          padding: "12px 16px",
          borderRadius: "6px",
          marginBottom: "var(--spacing-lg)",
        }}>
          {successMessage}
        </div>
      )}

      <div style={{
        display: "flex",
        gap: "12px",
        marginBottom: "24px",
        borderBottom: "1px solid var(--border)",
        paddingBottom: "12px",
      }}>
        <button
          onClick={() => setActiveTab("programs")}
          style={{
            padding: "10px 20px",
            border: "none",
            borderBottom: activeTab === "programs" ? "2px solid var(--accent)" : "none",
            background: "transparent",
            color: activeTab === "programs" ? "var(--accent)" : "var(--muted)",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          🏫 Apply for Programs
        </button>
        <button
          onClick={() => setActiveTab("application")}
          style={{
            padding: "10px 20px",
            border: "none",
            borderBottom: activeTab === "application" ? "2px solid var(--accent)" : "none",
            background: "transparent",
            color: activeTab === "application" ? "var(--accent)" : "var(--muted)",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          📋 Apply for Subjects
        </button>
        <button
          onClick={() => setActiveTab("teaching")}
          style={{
            padding: "10px 20px",
            border: "none",
            borderBottom: activeTab === "teaching" ? "2px solid var(--accent)" : "none",
            background: "transparent",
            color: activeTab === "teaching" ? "var(--accent)" : "var(--muted)",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          👥 My Classes & Attendance
        </button>
      </div>

      {/* Apply for Programs Tab */}
      {activeTab === "programs" && (
        <div>
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "var(--text)",
              marginBottom: "16px",
            }}>Available Programs</h2>
            
            {programs.length === 0 ? (
              <p style={{ color: "var(--muted)" }}>No programs available</p>
            ) : (
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "16px",
                marginBottom: "32px",
              }}>
                {programs.map(program => (
                  <div
                    key={program.id}
                    style={{
                      background: "var(--surface2)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      padding: "16px",
                    }}
                  >
                    <h3 style={{
                      fontWeight: 700,
                      fontSize: "15px",
                      color: "var(--text)",
                      margin: "0 0 8px 0",
                    }}>
                      {program.code}
                    </h3>
                    <p style={{
                      fontSize: "13px",
                      color: "var(--muted)",
                      margin: "0 0 12px 0",
                    }}>
                      {program.name}
                    </p>
                    <div style={{
                      fontSize: "12px",
                      color: "var(--muted)",
                      marginBottom: "12px",
                      display: "flex",
                      justifyContent: "space-between",
                    }}>
                      <span>Type: {program.type || "Standard"}</span>
                    </div>
                    <button
                      onClick={() => handleApplyForProgram(program)}
                      disabled={appliedPrograms.find(p => p.id === program.id)}
                      style={{
                        background: appliedPrograms.find(p => p.id === program.id)
                          ? "rgba(62,207,142,0.1)"
                          : "var(--accent)",
                        color: appliedPrograms.find(p => p.id === program.id)
                          ? "var(--green)"
                          : "#fff",
                        border: appliedPrograms.find(p => p.id === program.id)
                          ? "1px solid rgba(62,207,142,0.3)"
                          : "none",
                        borderRadius: "6px",
                        padding: "8px 12px",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: appliedPrograms.find(p => p.id === program.id) ? "default" : "pointer",
                        width: "100%",
                      }}
                    >
                      {appliedPrograms.find(p => p.id === program.id) ? "✓ Applied" : "Apply for Program"}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {appliedPrograms.length > 0 && (
            <div style={{ marginTop: "32px" }}>
              <h2 style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "var(--text)",
                marginBottom: "12px",
              }}>Your Applied Programs ({appliedPrograms.length})</h2>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "16px",
              }}>
                {appliedPrograms.map(program => (
                  <div
                    key={program.id}
                    style={{
                      background: "rgba(62,207,142,0.08)",
                      border: "1px solid rgba(62,207,142,0.3)",
                      borderRadius: "8px",
                      padding: "16px",
                    }}
                  >
                    <h3 style={{
                      fontWeight: 700,
                      fontSize: "15px",
                      color: "var(--text)",
                      margin: "0 0 8px 0",
                    }}>
                      {program.code}
                    </h3>
                    <p style={{
                      fontSize: "13px",
                      color: "var(--muted)",
                      margin: "0 0 12px 0",
                    }}>
                      {program.name}
                    </p>
                    <div style={{
                      fontSize: "12px",
                      color: "var(--green)",
                      marginBottom: "12px",
                      fontWeight: 600,
                    }}>
                      ✓ Application Submitted
                    </div>
                    <button
                      onClick={() => handleRemoveProgramApplication(program.id)}
                      style={{
                        background: "rgba(239,68,68,0.1)",
                        color: "#ef4444",
                        border: "1px solid rgba(239,68,68,0.3)",
                        borderRadius: "6px",
                        padding: "8px 12px",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        width: "100%",
                      }}
                    >
                      Withdraw Application
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      
      {activeTab === "application" && (
        <div>
          <div style={{ marginBottom: "24px" }}>
            <h2 style={{
              fontSize: "16px",
              fontWeight: 700,
              color: "var(--text)",
              marginBottom: "12px",
            }}>Select a Program</h2>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
              gap: "12px",
            }}>
              {programs.map(prog => (
                <button
                  key={prog.id}
                  onClick={() => handleProgramSelect(prog.code)}
                  style={{
                    background: selectedProgram === prog.code ? "var(--accent)" : "var(--surface2)",
                    color: selectedProgram === prog.code ? "#fff" : "var(--text)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    fontSize: "13px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  {prog.code}
                </button>
              ))}
            </div>
          </div>

          {selectedProgram && (
            <div>
              <h2 style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "var(--text)",
                marginBottom: "12px",
              }}>Available Subjects in {selectedProgram}</h2>

              {programSubjects.length === 0 ? (
                <p style={{ color: "var(--muted)" }}>No subjects available for this program</p>
              ) : (
                <div style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                  gap: "16px",
                }}>
                  {programSubjects.map(subject => (
                    <div
                      key={subject.id}
                      style={{
                        background: "var(--surface2)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                        padding: "16px",
                      }}
                    >
                      <h3 style={{
                        fontWeight: 700,
                        fontSize: "14px",
                        color: "var(--text)",
                        margin: "0 0 8px 0",
                      }}>
                        {subject.code}
                      </h3>
                      <p style={{
                        fontSize: "12px",
                        color: "var(--muted)",
                        margin: "0 0 12px 0",
                      }}>
                        {subject.title}
                      </p>
                      <div style={{
                        fontSize: "11px",
                        color: "var(--muted)",
                        marginBottom: "12px",
                      }}>
                        <p style={{ margin: "0 0 4px 0" }}>Units: {subject.units}</p>
                        <p style={{ margin: "0" }}>Semester: {subject.semester}</p>
                      </div>
                      <button
                        onClick={() => handleApplyForSubject(subject)}
                        disabled={appliedSubjects.find(s => s.id === subject.id)}
                        style={{
                          background: appliedSubjects.find(s => s.id === subject.id)
                            ? "rgba(62,207,142,0.1)"
                            : "var(--accent)",
                          color: appliedSubjects.find(s => s.id === subject.id)
                            ? "var(--green)"
                            : "#fff",
                          border: appliedSubjects.find(s => s.id === subject.id)
                            ? "1px solid rgba(62,207,142,0.3)"
                            : "none",
                          borderRadius: "6px",
                          padding: "8px 12px",
                          fontSize: "11px",
                          fontWeight: 600,
                          cursor: appliedSubjects.find(s => s.id === subject.id) ? "default" : "pointer",
                          width: "100%",
                        }}
                      >
                        {appliedSubjects.find(s => s.id === subject.id) ? "✓ Applied" : "Apply for Subject"}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {appliedSubjects.length > 0 && (
            <div style={{ marginTop: "32px" }}>
              <h2 style={{
                fontSize: "16px",
                fontWeight: 700,
                color: "var(--text)",
                marginBottom: "12px",
              }}>Your Applications ({appliedSubjects.length})</h2>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
                gap: "16px",
              }}>
                {appliedSubjects.map(subject => (
                  <div
                    key={subject.id}
                    style={{
                      background: "rgba(62,207,142,0.08)",
                      border: "1px solid rgba(62,207,142,0.3)",
                      borderRadius: "8px",
                      padding: "16px",
                    }}
                  >
                    <h3 style={{
                      fontWeight: 700,
                      fontSize: "14px",
                      color: "var(--text)",
                      margin: "0 0 8px 0",
                    }}>
                      {subject.code}
                    </h3>
                    <p style={{
                      fontSize: "12px",
                      color: "var(--muted)",
                      margin: "0 0 12px 0",
                    }}>
                      {subject.title}
                    </p>
                    <div style={{
                      fontSize: "11px",
                      color: "var(--green)",
                      marginBottom: "12px",
                      fontWeight: 600,
                    }}>
                      ✓ Application Submitted
                    </div>
                    <button
                      onClick={() => handleRemoveApplication(subject.id)}
                      style={{
                        background: "rgba(239,68,68,0.1)",
                        color: "#ef4444",
                        border: "1px solid rgba(239,68,68,0.3)",
                        borderRadius: "6px",
                        padding: "8px 12px",
                        fontSize: "11px",
                        fontWeight: 600,
                        cursor: "pointer",
                        width: "100%",
                      }}
                    >
                      Withdraw Application
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Teaching Tab */}
      {activeTab === "teaching" && (
        <div>
          {appliedSubjects.length === 0 ? (
            <p style={{ color: "var(--muted)" }}>
              You haven't applied for any subjects yet. Go to the "Apply for Subjects" tab to apply.
            </p>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
              gap: "20px",
            }}>
              {appliedSubjects.map(subject => (
                <div
                  key={subject.id}
                  style={{
                    background: "var(--surface2)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "20px",
                  }}
                >
                  <h3 style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    color: "var(--text)",
                    margin: "0 0 4px 0",
                  }}>
                    {subject.code}
                  </h3>
                  <p style={{
                    fontSize: "13px",
                    color: "var(--muted)",
                    margin: "0 0 16px 0",
                  }}>
                    {subject.title}
                  </p>

                  <div style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    padding: "12px",
                    marginTop: "12px",
                  }}>
                    <p style={{
                      fontSize: "11px",
                      color: "var(--muted)",
                      fontWeight: 600,
                      margin: "0 0 12px 0",
                    }}>ATTENDANCE TRACKING</p>

                    <div style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px",
                    }}>
                      {["Student 1", "Student 2", "Student 3"].map((student, idx) => {
                        const todayKey = `${subject.id}_${student}_${new Date().toISOString().split('T')[0]}`;
                        const isPresent = attendanceData[todayKey];
                        return (
                          <button
                            key={idx}
                            onClick={() =>
                              handleToggleAttendance(
                                subject.id,
                                student,
                                new Date().toISOString().split('T')[0]
                              )
                            }
                            style={{
                              background: isPresent ? "rgba(62,207,142,0.15)" : "transparent",
                              border: isPresent
                                ? "1px solid rgba(62,207,142,0.3)"
                                : "1px solid var(--border)",
                              color: isPresent ? "var(--green)" : "var(--text)",
                              borderRadius: "6px",
                              padding: "10px 12px",
                              fontSize: "12px",
                              fontWeight: 600,
                              cursor: "pointer",
                              textAlign: "left",
                              transition: "all 0.2s",
                            }}
                          >
                            {isPresent ? "✓" : "○"} {student}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
