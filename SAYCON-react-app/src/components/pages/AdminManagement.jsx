import { useState, useEffect } from "react";
import { fetchPrograms, fetchSubjects } from "../../services/api";
import useAsyncData from "../../hooks/useAsyncData";

// Mock users data
const mockUsers = [
  {
    id: 1,
    username: 'teacher',
    name: 'Prof. Juan Garcia',
    email: 'juan.garcia@saycon.edu',
    role: 'teacher',
    department: 'Information Technology',
    status: 'Active',
    joinDate: '2024-01-15',
  },
  {
    id: 2,
    username: 'student',
    name: 'Ana Santos',
    email: 'ana.santos@saycon.edu',
    role: 'student',
    program: 'BSCS',
    year: '3rd Year',
    status: 'Active',
    joinDate: '2024-02-01',
  },
  {
    id: 3,
    username: 'student2',
    name: 'Carlos Mendez',
    email: 'carlos.mendez@saycon.edu',
    role: 'student',
    program: 'BSIT',
    year: '2nd Year',
    status: 'Active',
    joinDate: '2024-01-20',
  },
  {
    id: 4,
    username: 'teacher2',
    name: 'Dr. Maria Gonzalez',
    email: 'maria.gonzalez@saycon.edu',
    role: 'teacher',
    department: 'Science',
    status: 'Active',
    joinDate: '2024-01-10',
  },
];

export default function AdminManagement() {
  const [activeTab, setActiveTab] = useState("programs");
  const [programs, setPrograms] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [users, setUsers] = useState(mockUsers);
  const [loading, setLoading] = useState(true);
  const [showAddModalP, setShowAddModalP] = useState(false);
  const [showAddModalS, setShowAddModalS] = useState(false);
  const [showAddModalU, setShowAddModalU] = useState(false);
  const [newProgram, setNewProgram] = useState({ code: "", name: "", type: "Bachelor's", status: "Active" });
  const [newSubject, setNewSubject] = useState({ code: "", title: "", units: 3, program: "", semester: "1st Semester" });
  const [newUser, setNewUser] = useState({ username: "", name: "", email: "", role: "student", department: "", program: "", year: "" });
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const prog = await fetchPrograms();
      const subj = await fetchSubjects();
      setPrograms(prog);
      setSubjects(subj);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      setPrograms([]);
      setSubjects([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProgram = () => {
    if (!newProgram.code || !newProgram.name) {
      alert("Please fill in all required fields");
      return;
    }

    const programToAdd = {
      id: Math.max(...programs.map(p => p.id), 0) + 1,
      ...newProgram,
      description: `${newProgram.name} program`,
      duration: "4 years",
      totalUnits: 148,
      addedDate: new Date().toISOString().split('T')[0],
      yearLevels: [],
    };

    const updated = [...programs, programToAdd];
    setPrograms(updated);
    localStorage.setItem('programs', JSON.stringify(updated));
    setShowAddModalP(false);
    setNewProgram({ code: "", name: "", type: "Bachelor's", status: "Active" });
    setSuccessMessage("✓ Program added successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleRemoveProgram = (id) => {
    if (confirm("Are you sure you want to remove this program?")) {
      const updated = programs.filter(p => p.id !== id);
      setPrograms(updated);
      localStorage.setItem('programs', JSON.stringify(updated));
      setSuccessMessage("✓ Program removed successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleAddSubject = () => {
    if (!newSubject.code || !newSubject.title || !newSubject.program) {
      alert("Please fill in all required fields");
      return;
    }

    const subjectToAdd = {
      id: Math.max(...subjects.map(s => s.id), 0) + 1,
      ...newSubject,
      addedDate: new Date().toISOString().split('T')[0],
      prerequisites: [],
    };

    const updated = [...subjects, subjectToAdd];
    setSubjects(updated);
    localStorage.setItem('subjects', JSON.stringify(updated));
    setShowAddModalS(false);
    setNewSubject({ code: "", title: "", units: 3, program: "", semester: "1st Semester" });
    setSuccessMessage("✓ Subject added successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleRemoveSubject = (id) => {
    if (confirm("Are you sure you want to remove this subject?")) {
      const updated = subjects.filter(s => s.id !== id);
      setSubjects(updated);
      localStorage.setItem('subjects', JSON.stringify(updated));
      setSuccessMessage("✓ Subject removed successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleAddUser = () => {
    if (!newUser.username || !newUser.name || !newUser.email) {
      alert("Please fill in all required fields");
      return;
    }

    const userToAdd = {
      id: Math.max(...users.map(u => u.id), 0) + 1,
      ...newUser,
      status: "Active",
      joinDate: new Date().toISOString().split('T')[0],
    };

    const updated = [...users, userToAdd];
    setUsers(updated);
    localStorage.setItem('users', JSON.stringify(updated));
    setShowAddModalU(false);
    setNewUser({ username: "", name: "", email: "", role: "student", department: "", program: "", year: "" });
    setSuccessMessage("✓ User added successfully!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  const handleRemoveUser = (id) => {
    if (confirm("Are you sure you want to remove this user? This action cannot be undone.")) {
      const updated = users.filter(u => u.id !== id);
      setUsers(updated);
      localStorage.setItem('users', JSON.stringify(updated));
      setSuccessMessage("✓ User removed successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleToggleUserStatus = (id) => {
    const updated = users.map(u => 
      u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u
    );
    setUsers(updated);
    localStorage.setItem('users', JSON.stringify(updated));
    setSuccessMessage("✓ User status updated!");
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  if (loading) return <div style={{ padding: "var(--spacing-lg)" }}>Loading...</div>;

  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <h1 style={{
        fontFamily: "var(--font-display)",
        fontSize: "28px",
        fontWeight: 800,
        marginBottom: "8px",
      }}>Admin Management</h1>
      <p style={{ color: "var(--muted)", fontSize: "14px", marginBottom: "var(--spacing-xl)" }}>
        Manage programs, subjects, and users in the system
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
          📚 Programs
        </button>
        <button
          onClick={() => setActiveTab("subjects")}
          style={{
            padding: "10px 20px",
            border: "none",
            borderBottom: activeTab === "subjects" ? "2px solid var(--accent)" : "none",
            background: "transparent",
            color: activeTab === "subjects" ? "var(--accent)" : "var(--muted)",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          📘 Subjects
        </button>
        <button
          onClick={() => setActiveTab("users")}
          style={{
            padding: "10px 20px",
            border: "none",
            borderBottom: activeTab === "users" ? "2px solid var(--accent)" : "none",
            background: "transparent",
            color: activeTab === "users" ? "var(--accent)" : "var(--muted)",
            fontSize: "14px",
            fontWeight: 600,
            cursor: "pointer",
            transition: "all 0.2s",
          }}
        >
          👥 Users
        </button>
      </div>

      {/* Programs Tab */}
      {activeTab === "programs" && (
        <div>
          <div style={{ marginBottom: "24px" }}>
            <button
              onClick={() => setShowAddModalP(true)}
              style={{
                background: "var(--accent)",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              + Add Program
            </button>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "16px",
          }}>
            {programs.length === 0 ? (
              <p style={{ color: "var(--muted)" }}>No programs found</p>
            ) : (
              programs.map(program => (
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
                    fontSize: "14px",
                    color: "var(--text)",
                    margin: "0 0 8px 0",
                  }}>
                    {program.code}
                  </h3>
                  <p style={{
                    fontSize: "12px",
                    color: "var(--muted)",
                    margin: "0 0 12px 0",
                  }}>
                    {program.name}
                  </p>
                  <div style={{
                    fontSize: "11px",
                    color: "var(--muted)",
                    marginBottom: "12px",
                  }}>
                    <p style={{ margin: "0 0 4px 0" }}>Type: {program.type}</p>
                    <p style={{ margin: "0 0 4px 0" }}>Status: {program.status}</p>
                  </div>
                  <button
                    onClick={() => handleRemoveProgram(program.id)}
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
                    🗑️ Remove Program
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Subjects Tab */}
      {activeTab === "subjects" && (
        <div>
          <div style={{ marginBottom: "24px" }}>
            <button
              onClick={() => setShowAddModalS(true)}
              style={{
                background: "var(--accent)",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              + Add Subject
            </button>
          </div>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "16px",
          }}>
            {subjects.length === 0 ? (
              <p style={{ color: "var(--muted)" }}>No subjects found</p>
            ) : (
              subjects.map(subject => (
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
                    <p style={{ margin: "0 0 4px 0" }}>Program: {subject.program}</p>
                    <p style={{ margin: "0 0 4px 0" }}>Units: {subject.units}</p>
                    <p style={{ margin: "0" }}>Semester: {subject.semester}</p>
                  </div>
                  <button
                    onClick={() => handleRemoveSubject(subject.id)}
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
                    🗑️ Remove Subject
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Users Tab */}
      {activeTab === "users" && (
        <div>
          <div style={{ marginBottom: "24px" }}>
            <button
              onClick={() => setShowAddModalU(true)}
              style={{
                background: "var(--accent)",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                fontWeight: 600,
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              + Add User
            </button>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}>
            {users.length === 0 ? (
              <p style={{ color: "var(--muted)" }}>No users found</p>
            ) : (
              users.map(user => (
                <div
                  key={user.id}
                  style={{
                    background: "var(--surface2)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "16px",
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                      <img
                        src={`https://ui-avatars.com/api/?name=${user.name}&background=random&color=fff`}
                        alt={user.name}
                        style={{ width: "32px", height: "32px", borderRadius: "50%" }}
                      />
                      <div>
                        <h3 style={{
                          fontWeight: 700,
                          fontSize: "14px",
                          color: "var(--text)",
                          margin: "0",
                        }}>
                          {user.name}
                        </h3>
                        <p style={{
                          fontSize: "11px",
                          color: "var(--muted)",
                          margin: "0",
                        }}>
                          @{user.username}
                        </p>
                      </div>
                    </div>
                    <div style={{
                      fontSize: "11px",
                      color: "var(--muted)",
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                      gap: "8px",
                    }}>
                      <p style={{ margin: "0" }}>📧 {user.email}</p>
                      <p style={{ margin: "0" }}>🔑 {user.role.charAt(0).toUpperCase() + user.role.slice(1)}</p>
                      {user.department && <p style={{ margin: "0" }}>🏢 {user.department}</p>}
                      {user.program && <p style={{ margin: "0" }}>📚 {user.program} ({user.year})</p>}
                      <p style={{ 
                        margin: "0",
                        color: user.status === 'Active' ? 'var(--green)' : 'var(--red)',
                        fontWeight: 600
                      }}>
                        {user.status === 'Active' ? '✓' : '✕'} {user.status}
                      </p>
                    </div>
                  </div>
                  <div style={{
                    display: "flex",
                    gap: "8px",
                    flexDirection: "column",
                  }}>
                    <button
                      onClick={() => handleToggleUserStatus(user.id)}
                      style={{
                        background: user.status === 'Active' ? "rgba(255,193,7,0.1)" : "rgba(76,175,80,0.1)",
                        color: user.status === 'Active' ? "#ffc107" : "var(--green)",
                        border: `1px solid ${user.status === 'Active' ? "rgba(255,193,7,0.3)" : "rgba(76,175,80,0.3)"}`,
                        borderRadius: "6px",
                        padding: "6px 12px",
                        fontSize: "11px",
                        fontWeight: 600,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {user.status === 'Active' ? '⏸ Deactivate' : '▶ Activate'}
                    </button>
                    <button
                      onClick={() => handleRemoveUser(user.id)}
                      style={{
                        background: "rgba(239,68,68,0.1)",
                        color: "#ef4444",
                        border: "1px solid rgba(239,68,68,0.3)",
                        borderRadius: "6px",
                        padding: "6px 12px",
                        fontSize: "11px",
                        fontWeight: 600,
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                      }}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Add Program Modal */}
      {showAddModalP && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 200,
          }}
          onClick={() => setShowAddModalP(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "var(--surface)",
              borderRadius: "var(--radius)",
              padding: "36px",
              width: "90%",
              maxWidth: "500px",
              border: "1px solid var(--border)",
            }}
          >
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "20px",
              fontWeight: 700,
              marginBottom: "24px",
            }}>Add New Program</h2>

            {["code", "name"].map(field => (
              <div key={field} style={{ marginBottom: "16px" }}>
                <label style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: 600,
                }}>
                  {field === "code" ? "Program Code" : "Program Name"}
                </label>
                <input
                  value={newProgram[field]}
                  onChange={(e) => setNewProgram({ ...newProgram, [field]: e.target.value })}
                  placeholder={field === "code" ? "e.g., BSIT" : "e.g., Bachelor of Science in IT"}
                  className="input-field"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    background: "var(--surface2)",
                    color: "var(--text)",
                    fontSize: "13px",
                  }}
                />
              </div>
            ))}

            <div style={{ marginBottom: "16px" }}>
              <label style={{
                fontSize: "12px",
                color: "var(--muted)",
                display: "block",
                marginBottom: "6px",
                fontWeight: 600,
              }}>Type</label>
              <select
                value={newProgram.type}
                onChange={(e) => setNewProgram({ ...newProgram, type: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  background: "var(--surface2)",
                  color: "var(--text)",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <option>Bachelor's</option>
                <option>Diploma</option>
              </select>
            </div>

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowAddModalP(false)}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "var(--muted)",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleAddProgram}
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                Add Program
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Subject Modal */}
      {showAddModalS && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 200,
          }}
          onClick={() => setShowAddModalS(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "var(--surface)",
              borderRadius: "var(--radius)",
              padding: "36px",
              width: "90%",
              maxWidth: "500px",
              border: "1px solid var(--border)",
            }}
          >
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "20px",
              fontWeight: 700,
              marginBottom: "24px",
            }}>Add New Subject</h2>

            {["code", "title"].map(field => (
              <div key={field} style={{ marginBottom: "16px" }}>
                <label style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: 600,
                }}>
                  {field === "code" ? "Subject Code" : "Subject Title"}
                </label>
                <input
                  value={newSubject[field]}
                  onChange={(e) => setNewSubject({ ...newSubject, [field]: e.target.value })}
                  placeholder={field === "code" ? "e.g., IT101" : "e.g., Introduction to Programming"}
                  className="input-field"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    background: "var(--surface2)",
                    color: "var(--text)",
                    fontSize: "13px",
                  }}
                />
              </div>
            ))}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
              <div>
                <label style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: 600,
                }}>Units</label>
                <input
                  type="number"
                  value={newSubject.units}
                  onChange={(e) => setNewSubject({ ...newSubject, units: parseInt(e.target.value) })}
                  min="1"
                  max="5"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    background: "var(--surface2)",
                    color: "var(--text)",
                    fontSize: "13px",
                  }}
                />
              </div>
              <div>
                <label style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: 600,
                }}>Semester</label>
                <select
                  value={newSubject.semester}
                  onChange={(e) => setNewSubject({ ...newSubject, semester: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    background: "var(--surface2)",
                    color: "var(--text)",
                    fontSize: "13px",
                    cursor: "pointer",
                  }}
                >
                  <option>1st Semester</option>
                  <option>2nd Semester</option>
                  <option>Both</option>
                </select>
              </div>
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label style={{
                fontSize: "12px",
                color: "var(--muted)",
                display: "block",
                marginBottom: "6px",
                fontWeight: 600,
              }}>Program</label>
              <select
                value={newSubject.program}
                onChange={(e) => setNewSubject({ ...newSubject, program: e.target.value })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  background: "var(--surface2)",
                  color: "var(--text)",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <option value="">Select a program</option>
                {programs.map(p => (
                  <option key={p.id} value={p.code}>{p.code} - {p.name}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowAddModalS(false)}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "var(--muted)",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleAddSubject}
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                Add Subject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModalU && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 200,
          }}
          onClick={() => setShowAddModalU(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "var(--surface)",
              borderRadius: "var(--radius)",
              padding: "36px",
              width: "90%",
              maxWidth: "500px",
              border: "1px solid var(--border)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "20px",
              fontWeight: 700,
              marginBottom: "24px",
            }}>Add New User</h2>

            {["username", "name", "email"].map(field => (
              <div key={field} style={{ marginBottom: "16px" }}>
                <label style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: 600,
                }}>
                  {field === "username" ? "Username" : field === "name" ? "Full Name" : "Email"}
                </label>
                <input
                  value={newUser[field]}
                  onChange={(e) => setNewUser({ ...newUser, [field]: e.target.value })}
                  placeholder={field === "username" ? "e.g., john_doe" : field === "name" ? "e.g., John Doe" : "e.g., john@gmail.com"}
                  className="input-field"
                  type={field === "email" ? "email" : "text"}
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    background: "var(--surface2)",
                    color: "var(--text)",
                    fontSize: "13px",
                  }}
                />
              </div>
            ))}

            <div style={{ marginBottom: "16px" }}>
              <label style={{
                fontSize: "12px",
                color: "var(--muted)",
                display: "block",
                marginBottom: "6px",
                fontWeight: 600,
              }}>Role</label>
              <select
                value={newUser.role}
                onChange={(e) => setNewUser({ ...newUser, role: e.target.value, department: "", program: "", year: "" })}
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  background: "var(--surface2)",
                  color: "var(--text)",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>

            {newUser.role === "teacher" && (
              <div style={{ marginBottom: "16px" }}>
                <label style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  display: "block",
                  marginBottom: "6px",
                  fontWeight: 600,
                }}>Department</label>
                <input
                  value={newUser.department}
                  onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                  placeholder="e.g., Information Technology"
                  className="input-field"
                  style={{
                    width: "100%",
                    padding: "10px 12px",
                    border: "1px solid var(--border)",
                    borderRadius: "6px",
                    background: "var(--surface2)",
                    color: "var(--text)",
                    fontSize: "13px",
                  }}
                />
              </div>
            )}

            {newUser.role === "student" && (
              <>
                <div style={{ marginBottom: "16px" }}>
                  <label style={{
                    fontSize: "12px",
                    color: "var(--muted)",
                    display: "block",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}>Program</label>
                  <input
                    value={newUser.program}
                    onChange={(e) => setNewUser({ ...newUser, program: e.target.value })}
                    placeholder="e.g., BSIT"
                    className="input-field"
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      background: "var(--surface2)",
                      color: "var(--text)",
                      fontSize: "13px",
                    }}
                  />
                </div>

                <div style={{ marginBottom: "16px" }}>
                  <label style={{
                    fontSize: "12px",
                    color: "var(--muted)",
                    display: "block",
                    marginBottom: "6px",
                    fontWeight: 600,
                  }}>Year Level</label>
                  <select
                    value={newUser.year}
                    onChange={(e) => setNewUser({ ...newUser, year: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      border: "1px solid var(--border)",
                      borderRadius: "6px",
                      background: "var(--surface2)",
                      color: "var(--text)",
                      fontSize: "13px",
                      cursor: "pointer",
                    }}
                  >
                    <option value="">Select Year</option>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                  </select>
                </div>
              </>
            )}

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                onClick={() => setShowAddModalU(false)}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "var(--muted)",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleAddUser}
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                Add User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
