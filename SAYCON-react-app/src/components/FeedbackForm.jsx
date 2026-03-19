import { useState } from "react";

export default function FeedbackForm({ onClose, user }) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!subject.trim() || !message.trim()) {
      setError("Please fill in all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Store feedback in localStorage (since we're using frontend-only)
      const feedbackList = JSON.parse(localStorage.getItem('feedbacks') || '[]');
      const newFeedback = {
        id: Date.now(),
        senderName: user.username,
        senderEmail: user.email,
        senderRole: user.role,
        subject: subject,
        message: message,
        createdAt: new Date().toISOString(),
        read: false,
      };
      feedbackList.push(newFeedback);
      localStorage.setItem('feedbacks', JSON.stringify(feedbackList));

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (err) {
      setError("Failed to send feedback. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.7)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 200,
    }} onClick={onClose}>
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
          marginBottom: "8px",
        }}>Send Feedback</h2>
        <p style={{ color: "var(--muted)", fontSize: "13px", marginBottom: "24px" }}>
          Share your feedback with administrators
        </p>

        {success ? (
          <div style={{
            background: "rgba(62,207,142,0.15)",
            border: "1px solid rgba(62,207,142,0.3)",
            color: "var(--green)",
            padding: "16px",
            borderRadius: "8px",
            textAlign: "center",
          }}>
            ✓ Feedback sent successfully! Thank you for your input.
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && (
              <div style={{
                background: "rgba(239,68,68,0.15)",
                border: "1px solid rgba(239,68,68,0.3)",
                color: "#ef4444",
                padding: "12px 16px",
                borderRadius: "6px",
                marginBottom: "16px",
                fontSize: "13px",
              }}>
                {error}
              </div>
            )}

            <div style={{ marginBottom: "16px" }}>
              <label style={{
                fontSize: "12px",
                color: "var(--muted)",
                display: "block",
                marginBottom: "6px",
                fontWeight: 600,
              }}>Subject *</label>
              <input
                type="text"
                placeholder="e.g., Course Quality, Infrastructure..."
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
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
              }}>Message *</label>
              <textarea
                placeholder="Share your detailed feedback here..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="6"
                className="input-field"
                style={{
                  width: "100%",
                  padding: "10px 12px",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  background: "var(--surface2)",
                  color: "var(--text)",
                  fontSize: "13px",
                  fontFamily: "inherit",
                  resize: "vertical",
                }}
              />
            </div>

            <div style={{ marginBottom: "16px", fontSize: "12px", color: "var(--muted)" }}>
              <strong>From:</strong> {user.username} ({user.email})
            </div>

            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
              <button
                type="button"
                onClick={onClose}
                style={{
                  background: "transparent",
                  border: "1px solid var(--border)",
                  color: "var(--muted)",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "10px 20px",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: loading ? "not-allowed" : "pointer",
                  opacity: loading ? 0.6 : 1,
                }}
              >
                {loading ? "Sending..." : "Send Feedback"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
