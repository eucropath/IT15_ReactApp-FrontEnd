import { useState, useEffect } from "react";
import Navbar from "./components/common/Navbar";
import Dashboard from "./components/dashboard/Dashboard";
import SchoolCalendar from "./components/pages/SchoolCalendar";
import ProgramList from "./components/ProgramL";
import SubjectList from "./components/SubjectList";
import Weather from "./components/pages/Weather";
import Settings from "./components/pages/Settings";
import AdminManagement from "./components/pages/AdminManagement";
import TeacherManagement from "./components/pages/TeacherManagement";
import StudentAttendance from "./components/pages/StudentAttendance";
import Feedbacks from "./components/pages/Feedbacks";
import FeedbackForm from "./components/FeedbackForm";
import { SkeletonStyles } from "./components/common/Skeleton";
import Login from "./components/auth/login";
import SignUp from "./components/auth/signup";

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [isMenuOpen, setIsMenuOpen] = useState(() => typeof window !== 'undefined' ? window.innerWidth >= 769 : true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('auth_user');
    if (token) {
      setIsAuthenticated(true);
      if (storedUser) {
        try {
          setCurrentUser(JSON.parse(storedUser));
        } catch {
          // ignore parse errors
        }
      }
    }
    setAuthLoading(false);
  }, []);

  const getRandomGreeting = () => {
    const greetings = ["Hello", "Hi", "Hey", "Welcome", "Greetings"];
    return greetings[Math.floor(Math.random() * greetings.length)];
  };

  const normalizeRole = (role) => {
    if (!role) return "";
    const normalized = String(role).toLowerCase();
    const allowed = ["admin", "teacher", "student"];
    if (!allowed.includes(normalized)) return "";
    return normalized.charAt(0).toUpperCase() + normalized.slice(1);
  };

  const [greeting, setGreeting] = useState(getRandomGreeting);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const handleSignUp = (user) => {
    // After sign-up, user must login first
    setAuthMode("login");
  };

  const handleSwitchToSignUp = () => {
    setAuthMode("signup");
  };

  const handleSwitchToLogin = () => {
    setAuthMode("login");
  };

  const handleLogout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActivePage("dashboard");
    setAuthMode("login");
  };

  const renderPage = () => {
    const role = currentUser?.role;

    if (activePage === "dashboard") return <Dashboard role={role} />;
    if (activePage === "calendar") return <SchoolCalendar role={role} />;
    if (activePage === "programs" && role !== 'student') return <ProgramList />;
    if (activePage === "subjects") return <SubjectList />;
    if (activePage === "admin-management" && role === 'admin') return <AdminManagement />;
    if (activePage === "teacher-management" && role === 'teacher') return <TeacherManagement />;
    if (activePage === "attendance" && role === 'student') return <StudentAttendance />;
    if (activePage === "feedbacks" && role === 'admin') return <Feedbacks />;
    if (activePage === "weather" && (role === 'admin' || role === 'student')) return <Weather />;
    if ((activePage === "system" || activePage === "settings") && role === 'admin') return <Settings />;

    return <Dashboard role={role} />;
  };

  if (authLoading) {
    return (
      <>
        <SkeletonStyles />
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          background: 'var(--bg)',
          flexDirection: 'column',
          gap: '24px'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '12px',
            background: 'linear-gradient(90deg, rgba(79,142,247,0.5) 0%, rgba(124,92,252,0.5) 100%)',
            backgroundSize: '200% 100%',
            animation: 'skeleton-pulse 2s infinite',
          }} />
          <div style={{
            fontSize: '16px',
            color: 'var(--muted)',
            fontWeight: 500,
          }}>
            Loading...
          </div>
        </div>
      </>
    );
  }

  if (!isAuthenticated) {
    return authMode === "login" ? (
      <Login onLogin={handleLogin} onSwitchToSignUp={handleSwitchToSignUp} />
    ) : (
      <SignUp onSignUp={handleSignUp} onSwitchToLogin={handleSwitchToLogin} />
    );
  }

  const role = currentUser?.role;

  return (
    <>
      <SkeletonStyles />
      <div style={{ display: "flex", minHeight: "100vh", background: "var(--bg)" }}>
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        isOpen={isMenuOpen}
        setIsOpen={setIsMenuOpen}
        user={currentUser}
        onFeedbackClick={() => setShowFeedbackForm(true)}
        onLogout={handleLogout}
      />
      {showFeedbackForm && (
        <FeedbackForm
          user={currentUser}
          onClose={() => setShowFeedbackForm(false)}
        />
      )}
      <main style={{
        flex: 1,
        padding: "var(--spacing-lg)",
        marginLeft: isMenuOpen ? "220px" : "0",
        maxWidth: "1200px",
        width: "100%",
        transition: "margin-left 0.3s ease 0s",
        overflowX: "hidden",
      }}>
        <div style={{ position: "relative", marginBottom: "20px", height: "44px" }}>
          <div style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            color: "var(--muted)",
            fontWeight: 600,
          }}>
            {(() => {
              const username = currentUser?.username || "";
              return username ? `Hello, ${username}` : greeting;
            })()}
          </div>
        </div>
        {renderPage()}
      </main>
      </div>
    </>
  );
}