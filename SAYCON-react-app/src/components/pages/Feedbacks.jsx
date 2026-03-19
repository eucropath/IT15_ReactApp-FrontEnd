import { useState, useEffect } from "react";

export default function Feedbacks() {
  const [feedbacks, setFeedbacks] = useState([]);
  const [filter, setFilter] = useState("unread"); // "all", "unread", "read"
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFeedback, setSelectedFeedback] = useState(null);

  useEffect(() => {
    loadFeedbacks();
  }, []);

  const loadFeedbacks = () => {
    const stored = JSON.parse(localStorage.getItem('feedbacks') || '[]');
    setFeedbacks(stored.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  const handleMarkAsRead = (id) => {
    const updated = feedbacks.map(f => 
      f.id === id ? { ...f, read: true } : f
    );
    setFeedbacks(updated);
    localStorage.setItem('feedbacks', JSON.stringify(updated));
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this feedback?")) {
      const updated = feedbacks.filter(f => f.id !== id);
      setFeedbacks(updated);
      localStorage.setItem('feedbacks', JSON.stringify(updated));
      setSelectedFeedback(null);
    }
  };

  const filtered = feedbacks.filter(f => {
    const matchFilter = filter === "all" || (filter === "unread" ? !f.read : f.read);
    const matchSearch = !searchTerm || 
      f.senderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.senderEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.subject.toLowerCase().includes(searchTerm.toLowerCase());
    return matchFilter && matchSearch;
  });

  const unreadCount = feedbacks.filter(f => !f.read).length;

  return (
    <div style={{ padding: "var(--spacing-lg)" }}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "28px",
          fontWeight: 800,
          marginBottom: "8px",
        }}>Feedbacks</h1>
        <p style={{ color: "var(--muted)", fontSize: "14px" }}>
          {filtered.length} of {feedbacks.length} feedback items 
          {unreadCount > 0 && ` • ${unreadCount} unread`}
        </p>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: selectedFeedback ? "1fr 1fr" : "1fr",
        gap: "24px",
        marginBottom: "24px",
      }}>
        {/* Feedback List */}
        <div>
          <div style={{
            display: "flex",
            gap: "12px",
            marginBottom: "16px",
            flexWrap: "wrap",
          }}>
            <input
              type="text"
              placeholder="Search by name, email, or subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                flex: 1,
                minWidth: "200px",
                padding: "10px 12px",
                border: "1px solid var(--border)",
                borderRadius: "6px",
                background: "var(--surface2)",
                color: "var(--text)",
                fontSize: "13px",
              }}
            />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={{
                padding: "10px 12px",
                border: "1px solid var(--border)",
                borderRadius: "6px",
                background: "var(--surface2)",
                color: "var(--text)",
                fontSize: "13px",
                cursor: "pointer",
              }}
            >
              <option value="unread">Unread Only</option>
              <option value="all">All Feedbacks</option>
              <option value="read">Read Only</option>
            </select>
          </div>

          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            maxHeight: "600px",
            overflowY: "auto",
            paddingRight: "8px",
          }}>
            {filtered.length === 0 ? (
              <div style={{
                background: "var(--surface2)",
                border: "1px solid var(--border)",
                borderRadius: "8px",
                padding: "24px",
                textAlign: "center",
                color: "var(--muted)",
              }}>
                <p style={{ fontSize: "14px", margin: 0 }}>No feedbacks to display</p>
              </div>
            ) : (
              filtered.map(feedback => (
                <div
                  key={feedback.id}
                  onClick={() => {
                    setSelectedFeedback(feedback);
                    handleMarkAsRead(feedback.id);
                  }}
                  style={{
                    background: feedback.read ? "var(--surface2)" : "rgba(124,92,252,0.08)",
                    border: selectedFeedback?.id === feedback.id 
                      ? "1px solid var(--accent)" 
                      : "1px solid var(--border)",
                    borderRadius: "8px",
                    padding: "16px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "var(--accent)";
                    e.currentTarget.style.transform = "translateX(4px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = selectedFeedback?.id === feedback.id 
                      ? "var(--accent)" 
                      : "var(--border)";
                    e.currentTarget.style.transform = "translateX(0)";
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    gap: "12px",
                    marginBottom: "8px",
                  }}>
                    <div>
                      <h3 style={{
                        fontWeight: 600,
                        fontSize: "13px",
                        color: "var(--text)",
                        margin: "0 0 4px 0",
                      }}>
                        {feedback.subject}
                      </h3>
                      <p style={{
                        fontSize: "12px",
                        color: "var(--muted)",
                        margin: 0,
                      }}>
                        by {feedback.senderName}
                      </p>
                    </div>
                    {!feedback.read && (
                      <div style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        background: "var(--accent)",
                        marginTop: "4px",
                        flexShrink: 0,
                      }} />
                    )}
                  </div>
                  <p style={{
                    fontSize: "12px",
                    color: "var(--muted)",
                    margin: "0",
                  }}>
                    {new Date(feedback.createdAt).toLocaleDateString()} at {new Date(feedback.createdAt).toLocaleTimeString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Feedback Detail */}
        {selectedFeedback && (
          <div style={{
            background: "var(--surface2)",
            border: "1px solid var(--border)",
            borderRadius: "8px",
            padding: "24px",
            display: "flex",
            flexDirection: "column",
          }}>
            <h2 style={{
              fontFamily: "var(--font-display)",
              fontSize: "18px",
              fontWeight: 700,
              marginBottom: "16px",
              color: "var(--text)",
            }}>
              {selectedFeedback.subject}
            </h2>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px",
              marginBottom: "24px",
            }}>
              <div>
                <p style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  fontWeight: 600,
                  margin: "0 0 4px 0",
                }}>FROM</p>
                <p style={{
                  fontSize: "13px",
                  color: "var(--text)",
                  margin: 0,
                  fontWeight: 500,
                }}>
                  {selectedFeedback.senderName}
                </p>
                <p style={{
                  fontSize: "12px",
                  color: "var(--muted)",
                  margin: "4px 0 0 0",
                }}>
                  {selectedFeedback.senderEmail}
                </p>
              </div>
              <div>
                <p style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  fontWeight: 600,
                  margin: "0 0 4px 0",
                }}>ROLE</p>
                <p style={{
                  fontSize: "13px",
                  color: "var(--text)",
                  margin: 0,
                  fontWeight: 500,
                  textTransform: "capitalize",
                }}>
                  {selectedFeedback.senderRole}
                </p>
              </div>
            </div>

            <div style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "6px",
              padding: "16px",
              marginBottom: "24px",
              flex: 1,
            }}>
              <p style={{
                fontSize: "13px",
                color: "var(--text)",
                lineHeight: "1.6",
                margin: 0,
                whiteSpace: "pre-wrap",
              }}>
                {selectedFeedback.message}
              </p>
            </div>

            <div style={{
              fontSize: "11px",
              color: "var(--muted)",
              marginBottom: "24px",
            }}>
              Received: {new Date(selectedFeedback.createdAt).toLocaleString()}
            </div>

            <div style={{
              display: "flex",
              gap: "10px",
              justifyContent: "flex-end",
            }}>
              <button
                onClick={() => handleDelete(selectedFeedback.id)}
                style={{
                  background: "rgba(239,68,68,0.1)",
                  color: "#ef4444",
                  border: "1px solid rgba(239,68,68,0.3)",
                  borderRadius: "6px",
                  padding: "10px 16px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(239,68,68,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(239,68,68,0.1)";
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
