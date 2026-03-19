
import { useState, useEffect } from "react";
import { fetchPrograms, fetchSubjects, fetchEnrollmentData, fetchAttendanceData, fetchCourseDistribution } from "../../services/api";
import useAsyncData from "../../hooks/useAsyncData";
import EnrollmentChart from "./EnrollmentChart";
import CourseDistributionsChart from "./CourseDistributionsChart";
import AttendanceChart from "./AttendanceChart";
import { SkeletonGrid, SkeletonStatCard, SkeletonChart, SkeletonHeading, SkeletonText } from "../common/Skeleton";

const StatCard = ({ label, value, color = "var(--accent)" }) => (
  <div style={{
    background: "var(--surface)", border: "1px solid var(--border)",
    borderRadius: "var(--radius)", padding: "var(--spacing-lg)",
    borderTop: `3px solid ${color}`,
  }}>
    <div style={{ fontSize: "32px", fontWeight: 800, fontFamily: "var(--font-display)", color }}>{value}</div>
    <div style={{ fontSize: "13px", color: "var(--muted)", marginTop: "6px" }}>{label}</div>
  </div>
);

export default function Dashboard({ role }) {
  const isStudent = role === 'student';
  const isTeacher = role === 'teacher';
  const currentUser = JSON.parse(localStorage.getItem('auth_user') || '{}');
  const userSubjectsKey = `user_${currentUser.id}_subjects`;
  const [selectedSubjects, setSelectedSubjects] = useState([]);
  const [appliedPrograms, setAppliedPrograms] = useState([]);
  const [subjectsLoading, setSubjectsLoading] = useState(isStudent || isTeacher);

  const { data: programs, loading: programsLoading } = useAsyncData(fetchPrograms, []);
  const { data: subjects, loading: subjectsDataLoading } = useAsyncData(fetchSubjects, []);

  useEffect(() => {
    if (isStudent) {
      const userSubjectsJSON = localStorage.getItem(userSubjectsKey);
      const userSubjects = userSubjectsJSON ? JSON.parse(userSubjectsJSON) : [];
      setSelectedSubjects(userSubjects);
      setSubjectsLoading(false);
    } else if (isTeacher) {
      const teacherProgramsJSON = localStorage.getItem(`teacher_${currentUser.id}_applied_programs`);
      const teacherPrograms = teacherProgramsJSON ? JSON.parse(teacherProgramsJSON) : [];
      setAppliedPrograms(teacherPrograms);
      setSubjectsLoading(false);
    }
  }, [isStudent, isTeacher, userSubjectsKey]);

  const loading = programsLoading || subjectsDataLoading || subjectsLoading;

  if (loading) {
    return (
      <div style={{ padding: "var(--spacing-lg)" }}>
        <SkeletonHeading level={1} width="30%" />
        <SkeletonText lines={1} width="60%" />
        
        {isStudent && (
          <div style={{
            background: "linear-gradient(135deg, rgba(124,92,252,0.1) 0%, rgba(79,142,247,0.1) 100%)",
            border: "1px solid rgba(124,92,252,0.2)",
            borderRadius: "var(--radius)",
            padding: "var(--spacing-lg)",
            marginTop: "var(--spacing-xl)",
            marginBottom: "var(--spacing-xl)",
          }}>
            <div style={{ marginBottom: "16px" }}>
              <SkeletonHeading level={2} width="30%" />
            </div>
            <SkeletonGrid count={3} />
          </div>
        )}

        {isTeacher && (
          <div style={{
            background: "linear-gradient(135deg, rgba(124,92,252,0.1) 0%, rgba(79,142,247,0.1) 100%)",
            border: "1px solid rgba(124,92,252,0.2)",
            borderRadius: "var(--radius)",
            padding: "var(--spacing-lg)",
            marginTop: "var(--spacing-xl)",
            marginBottom: "var(--spacing-xl)",
          }}>
            <div style={{ marginBottom: "16px" }}>
              <SkeletonHeading level={2} width="30%" />
            </div>
            <SkeletonGrid count={2} />
          </div>
        )}

        {!isStudent && (
          <>
            <div style={{ marginTop: "var(--spacing-xl)", marginBottom: "var(--spacing-xl)" }}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "16px",
              }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <SkeletonStatCard key={i} />
                ))}
              </div>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
              gap: "16px",
              marginBottom: "var(--spacing-xl)",
            }}>
              {Array.from({ length: 3 }).map((_, i) => (
                <SkeletonChart key={i} height="250px" />
              ))}
            </div>
          </>
        )}

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "16px",
        }}>
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}>
              <SkeletonHeading level={3} width="50%" />
              {Array.from({ length: 3 }).map((_, j) => (
                <div key={j}>
                  <SkeletonText lines={2} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  const totalPrograms = programs?.length ?? 0;
  const totalSubjects = subjects?.length ?? 0;
  const activePrograms = (programs ?? []).filter(p => p.status === "Active").length;
  const inactivePrograms = totalPrograms - activePrograms;
  const withPrereqs = (subjects ?? []).filter(s => s.prerequisites?.length > 0).length;

  const recentPrograms = [...(programs ?? [])].sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate)).slice(0, 3);
  const recentSubjects = [...(subjects ?? [])].sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate)).slice(0, 3);

  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: 800, marginBottom: "8px" }}>Dashboard</h1>
      <p style={{ color: "var(--muted)", marginBottom: "var(--spacing-xl)", fontSize: "14px" }}>
        {isStudent
          ? `Welcome ${currentUser.username}! You have ${selectedSubjects.length} subject(s) selected (${selectedSubjects.reduce((sum, s) => sum + (s.units || 0), 0)} total units).`
          : isTeacher
          ? `Welcome ${currentUser.username}! You have applied for ${appliedPrograms.length} program(s).`
          : "Overview of all programs and subject offerings."}
      </p>

      {/* Student Selected Subjects Section */}
      {isStudent && (
        <div style={{ 
          background: "linear-gradient(135deg, rgba(124,92,252,0.1) 0%, rgba(79,142,247,0.1) 100%)", 
          border: "1px solid rgba(124,92,252,0.2)",
          borderRadius: "var(--radius)", 
          padding: "var(--spacing-lg)",
          marginBottom: "var(--spacing-xl)"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--spacing-lg)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700 }}>📚 My Subjects</h2>
            <span style={{ background: "var(--accent2)", color: "white", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 }}>
              {selectedSubjects.length} selected
            </span>
          </div>
          
          {selectedSubjects.length === 0 ? (
            <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: 0 }}>
              No subjects selected yet. Go to the <strong>Subjects</strong> page to add subjects.
            </p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "var(--spacing-md)" }}>
              {selectedSubjects.map(subject => (
                <div 
                  key={subject.id} 
                  style={{
                    background: "var(--surface2)", 
                    border: "1px solid var(--border)",
                    borderRadius: "8px", 
                    padding: "var(--spacing-md)",
                    transition: "all 0.2s",
                    cursor: "default"
                  }}
                  onMouseEnter={e => { 
                    e.currentTarget.style.borderColor = "var(--accent2)"; 
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => { 
                    e.currentTarget.style.borderColor = "var(--border)"; 
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "8px" }}>
                    <span style={{ fontWeight: 700, color: "var(--accent2)", fontSize: "14px" }}>{subject.code}</span>
                    <span style={{ fontSize: "11px", background: "rgba(62,207,142,0.15)", color: "var(--green)", padding: "2px 8px", borderRadius: "4px" }}>
                      {subject.units} units
                    </span>
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text)", lineHeight: 1.4, marginBottom: "8px" }}>
                    {subject.title}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--muted)" }}>{subject.program}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Teacher Applied Programs Section */}
      {isTeacher && (
        <div style={{ 
          background: "linear-gradient(135deg, rgba(124,92,252,0.1) 0%, rgba(79,142,247,0.1) 100%)", 
          border: "1px solid rgba(124,92,252,0.2)",
          borderRadius: "var(--radius)", 
          padding: "var(--spacing-lg)",
          marginBottom: "var(--spacing-xl)"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "var(--spacing-lg)" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 700 }}>🏫 My Programs</h2>
            <span style={{ background: "var(--accent2)", color: "white", padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 }}>
              {appliedPrograms.length} applied
            </span>
          </div>
          
          {appliedPrograms.length === 0 ? (
            <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: 0 }}>
              No programs applied yet. Go to <strong>Teaching Management</strong> to apply for programs.
            </p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "var(--spacing-md)" }}>
              {appliedPrograms.map(program => (
                <div 
                  key={program.id} 
                  style={{
                    background: "var(--surface2)", 
                    border: "1px solid var(--border)",
                    borderRadius: "8px", 
                    padding: "var(--spacing-md)",
                    transition: "all 0.2s",
                    cursor: "default"
                  }}
                  onMouseEnter={e => { 
                    e.currentTarget.style.borderColor = "var(--accent2)"; 
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => { 
                    e.currentTarget.style.borderColor = "var(--border)"; 
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: "8px" }}>
                    <span style={{ fontWeight: 700, color: "var(--accent2)", fontSize: "14px" }}>{program.code}</span>
                    <span style={{ fontSize: "11px", background: "rgba(62,207,142,0.15)", color: "var(--green)", padding: "2px 8px", borderRadius: "4px" }}>
                      Applied
                    </span>
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text)", lineHeight: 1.4, marginBottom: "8px" }}>
                    {program.name}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--muted)" }}>{program.type || "Standard"}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Stats (not shown to students) */}
      {!isStudent && (
        <div className="grid-responsive" style={{ marginBottom: "var(--spacing-xl)" }}>
          <StatCard label="Total Programs" value={totalPrograms} color="var(--accent)" />
          <StatCard label="Total Subjects" value={totalSubjects} color="var(--accent2)" />
          <StatCard label="Active Programs" value={activePrograms} color="var(--green)" />
          <StatCard label="Inactive/Review" value={inactivePrograms} color="var(--yellow)" />
          <StatCard label="Subjects w/ Pre-reqs" value={withPrereqs} color="var(--red)" />
        </div>
      )}

      {/* Charts (not shown to students) */}
      {!isStudent && (
        <div className="grid-responsive" style={{ marginBottom: "var(--spacing-xl)" }}>
          <EnrollmentChart />
          <CourseDistributionsChart />
          <AttendanceChart />
        </div>
      )}

      {/* Recently Added */}
      <div className="grid-responsive">
        {(!isStudent ? [
          { title: "Recently Added Programs", items: recentPrograms, labelKey: "code", subKey: "name" },
          { title: "Recently Added Subjects", items: recentSubjects, labelKey: "code", subKey: "title" }
        ] : [
          { title: "Recently Added Subjects", items: recentSubjects, labelKey: "code", subKey: "title" }
        ]).map(({ title, items, labelKey, subKey }) => (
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