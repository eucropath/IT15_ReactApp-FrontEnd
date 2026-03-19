import { useState } from 'react';
import { login } from '../../services/api';
import Toast from '../common/Toast';

const Login = ({ onLogin, onSwitchToSignUp }) => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = 'Username is required';
    else if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name] || errors.general) {
      setErrors(prev => ({ ...prev, [name]: '', general: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await login(formData.username, formData.password);

      if (!response || !response.user) {
        throw new Error('Invalid response from server. Please try again.');
      }

      setToast({ type: 'success', message: `Welcome back, ${response.user.name || response.user.username}!` });
      setTimeout(() => onLogin(response.user), 500);
    } catch (error) {
      const message = error.message || 'Login failed. Please check your credentials.';
      setErrors({ general: message });
      setToast({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: 'var(--spacing-lg)' }}>
      <div className="login-bg" />
      <form
        onSubmit={handleSubmit}
        noValidate
        style={{
          width: '100%', maxWidth: '420px', padding: 'var(--spacing-xl)',
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          position: 'relative', zIndex: 1, animation: 'slideUp 0.4s ease'
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '8px', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800 }}>Welcome Back</h2>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '13px', marginBottom: 'var(--spacing-lg)' }}>
          Sign in to your account to continue
        </p>

        {errors.general && (
          <div style={{
            background: 'rgba(255, 107, 107, 0.15)', border: '1px solid rgba(255, 107, 107, 0.3)',
            color: 'var(--red)', padding: '12px 16px', borderRadius: '6px', marginBottom: 'var(--spacing-lg)',
            fontSize: '13px', display: 'flex', alignItems: 'center', gap: '8px', animation: 'slideDown 0.3s ease'
          }}>
            <span>✕</span>
            <span>{errors.general}</span>
          </div>
        )}

        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <label htmlFor="login-username" style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>
            Username
          </label>
          <input
            id="login-username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="input-field"
            style={{
              borderColor: errors.username ? 'var(--red)' : undefined,
              background: errors.username ? 'rgba(255, 107, 107, 0.05)' : undefined
            }}
            placeholder="Enter your username"
            autoComplete="username"
            aria-invalid={!!errors.username}
            aria-describedby={errors.username ? 'login-username-error' : undefined}
          />
          {errors.username && (
            <p id="login-username-error" className="error-message">✕ {errors.username}</p>
          )}
        </div>

        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <label htmlFor="login-password" style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>
            Password
          </label>
          <input
            id="login-password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
            style={{
              borderColor: errors.password ? 'var(--red)' : undefined,
              background: errors.password ? 'rgba(255, 107, 107, 0.05)' : undefined
            }}
            placeholder="Enter your password"
            autoComplete="current-password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'login-password-error' : undefined}
          />
          {errors.password && (
            <p id="login-password-error" className="error-message">✕ {errors.password}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            width: '100%', padding: '12px',
            background: isSubmitting ? 'var(--muted)' : 'var(--accent)',
            color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px',
            fontWeight: 700, cursor: isSubmitting ? 'not-allowed' : 'pointer',
            transition: 'all 0.2s', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
          }}
          onMouseEnter={e => { if (!isSubmitting) e.currentTarget.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
        >
          {isSubmitting ? (
            <>
              <span style={{
                display: 'inline-block', width: '14px', height: '14px',
                borderRadius: '50%', border: '2px solid white', borderTopColor: 'transparent',
                animation: 'spin 0.6s linear infinite'
              }} />
              Logging in...
            </>
          ) : (
            '🔓 Sign In'
          )}
        </button>

        <div style={{ textAlign: 'center', marginTop: 'var(--spacing-lg)', fontSize: '13px', color: 'var(--muted)' }}>
          Don't have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToSignUp}
            style={{
              background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer',
              fontWeight: 700, textDecoration: 'underline', transition: 'all 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.8'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
          >
            Create an account
          </button>
        </div>
      </form>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          duration={3000}
          onClose={() => setToast(null)}
        />
      )}

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .login-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 20%, rgba(91,158,247,0.25), transparent 50%),
            radial-gradient(circle at 80% 40%, rgba(139,111,255,0.25), transparent 45%),
            radial-gradient(circle at 50% 80%, rgba(77,217,124,0.18), transparent 55%),
            var(--bg);
          animation: floatBackground 12s ease-in-out infinite;
          z-index: 0;
        }
        @keyframes floatBackground {
          0%, 100% { background-position: 0% 0%, 100% 20%, 50% 100%; }
          50%       { background-position: 20% 30%, 80% 10%, 40% 90%; }
        }
      `}</style>
    </div>
  );
};

export default Login;
