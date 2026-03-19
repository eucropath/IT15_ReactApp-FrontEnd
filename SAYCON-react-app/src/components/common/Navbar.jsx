export default function Navbar({ activePage, setActivePage, isOpen, setIsOpen, user, onFeedbackClick, onLogout }) {
  const role = user?.role;

  const links = [
    { key: "dashboard", label: "Dashboard", icon: "🏠" },
    { key: "calendar", label: "Calendar", icon: "📅" },
    ...(role === 'admin' ? [{ key: "admin-management", label: "Admin Panel", icon: "🛠️" }] : []),
    ...(role === 'teacher' ? [{ key: "teacher-management", label: "Teaching", icon: "👨‍🏫" }] : []),
    ...(role !== 'student' ? [{ key: "programs", label: "Programs", icon: "📚" }] : []),
    { key: "subjects", label: "Subjects", icon: "📘" },
    ...(role === 'student' ? [{ key: "attendance", label: "Attendance", icon: "📍" }] : []),
    ...(role === 'admin' ? [{ key: "feedbacks", label: "Feedbacks", icon: "💬" }] : []),
    ...(role === 'admin' || role === 'student' ? [{ key: "weather", label: "Weather", icon: "☀️" }] : []),
    ...(role === 'admin' ? [{ key: "settings", label: "Settings", icon: "⚙️" }] : []),
  ];

  const handleLinkClick = (key) => {
    setActivePage(key);
    setIsOpen(false); // Close mobile menu on selection
  };

  const handleLogoutClick = () => {
    onLogout?.();
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="nav-toggle"
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        style={{ display: isOpen ? 'none' : 'block' }}
      >
        ☰
      </button>

      {isOpen && (
        <div className="nav-overlay" onClick={() => setIsOpen(false)} />
      )}

      <nav className={`sidebar ${isOpen ? "nav-open" : "nav-closed"}`}>
        <div style={{ 
          padding: "20px 24px", 
          fontFamily: "var(--font-display)", 
          fontWeight: 800, 
          fontSize: "18px", 
          letterSpacing: "-0.02em", 
          position: 'relative',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <span style={{ color: "var(--accent)" }}>EDU</span>
            <span style={{ color: "var(--text)" }}>TRACK</span>
          </div>
          {isOpen && (
            <button
              onClick={() => setIsOpen(false)}
              style={{
                background: 'rgba(0,0,0,0.05)',
                border: 'none',
                color: 'var(--muted)',
                fontSize: '20px',
                cursor: 'pointer',
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s ease',
                padding: '0',
                flexShrink: 0
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255,107,107,0.15)';
                e.currentTarget.style.color = 'var(--red)';
                e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(0,0,0,0.05)';
                e.currentTarget.style.color = 'var(--muted)';
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
              }}
              onMouseDown={(e) => {
                e.currentTarget.style.transform = 'scale(0.95) rotate(90deg)';
              }}
              onMouseUp={(e) => {
                e.currentTarget.style.transform = 'scale(1.1) rotate(90deg)';
              }}
              aria-label="Close navigation"
            >
              ✕
            </button>
          )}
        </div>

        {links.map(({ key, label, icon }) => {
          const active = activePage === key;
          return (
            <button key={key} onClick={() => handleLinkClick(key)} style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "12px 24px", margin: "2px 12px", borderRadius: "8px",
              background: active ? "rgba(79,142,247,0.12)" : "transparent",
              color: active ? "var(--accent)" : "var(--muted)",
              border: "none", fontSize: "14px", fontWeight: active ? 600 : 400,
              cursor: "pointer", textAlign: "left", transition: "all 0.2s",
            }}>
              <span style={{ fontSize: "18px" }}>{icon}</span>
              {label}
            </button>
          );
        })}

        {role !== 'admin' && (
          <button
            onClick={onFeedbackClick}
            style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "12px 24px", margin: "2px 12px", borderRadius: "8px",
              background: "transparent",
              color: "var(--muted)",
              border: "none", fontSize: "14px", fontWeight: 400,
              cursor: "pointer", textAlign: "left", transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(79,142,247,0.12)";
              e.currentTarget.style.color = "var(--accent)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--muted)";
            }}
          >
            <span style={{ fontSize: "18px" }}>📧</span>
            Send Feedback
          </button>
        )}

        <div style={{ marginTop: "auto", padding: "12px 12px 0 12px", borderTop: "1px solid var(--border)" }}>
          <button
            onClick={handleLogoutClick}
            style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "12px 24px", margin: "0", width: "100%", borderRadius: "8px",
              background: "transparent",
              color: "var(--muted)",
              border: "none", fontSize: "14px", fontWeight: 400,
              cursor: "pointer", textAlign: "left", transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,107,107,0.12)";
              e.currentTarget.style.color = "var(--red)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--muted)";
            }}
          >
            <span style={{ fontSize: "18px" }}>🚪</span>
            Logout
          </button>
          <div style={{ padding: "12px 24px", fontSize: "11px", color: "var(--muted)", textAlign: "left" }}>
            v-Beta . Frontend and Back End
          </div>
        </div>
      </nav>

      <style>{`
        .nav-toggle {
          position: fixed;
          top: 16px;
          left: 16px;
          z-index: 1002;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 6px;
          padding: 8px;
          cursor: pointer;
          color: var(--text);
          font-size: 18px;
        }

        .nav-overlay {
          display: none;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          z-index: 1000;
        }

        .sidebar {
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
          width: 220px;
          background: var(--surface);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          padding: 28px 0;
          transform: translateX(0);
          transition: transform 0.3s ease;
          z-index: 1001;
        }

        .nav-closed {
          transform: translateX(-220px);
        }

        .nav-open {
          transform: translateX(0);
        }

        @media (max-width: 768px) {
          .nav-closed {
            transform: translateX(-100%);
          }

          .nav-overlay {
            display: block;
          }
        }
      `}</style>
    </>
  );
}