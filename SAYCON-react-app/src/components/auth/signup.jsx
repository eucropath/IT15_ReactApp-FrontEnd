import { useState } from 'react';
import { register } from '../../services/api';
import Toast from '../common/Toast';

const SignUp = ({ onSignUp, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);

  const validate = () => {
    const newErrors = {};

    if (!formData.username.trim()) newErrors.username = 'Username is required';
    else if (formData.username.length < 3) newErrors.username = 'Username must be at least 3 characters';

    if (!formData.email.trim()) newErrors.email = 'Gmail address is required';
    else if (!formData.email.endsWith('@gmail.com')) newErrors.email = 'Must use a valid Gmail address (@gmail.com)';

    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    // Only validate confirmPassword if password itself is valid
    if (!newErrors.password) {
      if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'Please confirm your password';
      } else if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match';
      }
    }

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
      const response = await register(formData.username, formData.email, formData.password, formData.role);

      if (!response || !response.user) {
        throw new Error('Invalid response from server. Please try again.');
      }

      setToast({ type: 'success', message: `Account created! Welcome, ${response.user.name || response.user.username}!` });
      setTimeout(() => onSignUp(response.user), 500);
    } catch (error) {
      const message = error.message || 'Sign up failed. Please try again.';
      setErrors({ general: message });
      setToast({ type: 'error', message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', padding: 'var(--spacing-lg)' }}>
      <div className="signup-bg" />
      <form
        onSubmit={handleSubmit}
        noValidate
        style={{
          width: '100%', maxWidth: '400px', padding: 'var(--spacing-xl)',
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          position: 'relative', zIndex: 1, animation: 'slideUp 0.4s ease'
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '8px', fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 800 }}>
          Create Account
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--muted)', fontSize: '13px', marginBottom: 'var(--spacing-lg)' }}>
          Join us — it only takes a minute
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
          <label htmlFor="signup-username" style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>
            Username
          </label>
          <input
            id="signup-username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="input-field"
            style={{ borderColor: errors.username ? 'var(--red)' : undefined, background: errors.username ? 'rgba(255,107,107,0.05)' : undefined }}
            placeholder="Choose a username"
            autoComplete="username"
            aria-invalid={!!errors.username}
          />
          {errors.username && <p className="error-message">✕ {errors.username}</p>}
        </div>

        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <label htmlFor="signup-email" style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>
            Gmail Address
          </label>
          <input
            id="signup-email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="input-field"
            style={{ borderColor: errors.email ? 'var(--red)' : undefined, background: errors.email ? 'rgba(255,107,107,0.05)' : undefined }}
            placeholder="example@gmail.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="error-message">✕ {errors.email}</p>}
        </div>

        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <label htmlFor="signup-role" style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>
            Account Type
          </label>
          <select
            id="signup-role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="input-field"
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
          </select>
        </div>

        <div style={{ marginBottom: 'var(--spacing-md)' }}>
          <label htmlFor="signup-password" style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="input-field"
            style={{ borderColor: errors.password ? 'var(--red)' : undefined, background: errors.password ? 'rgba(255,107,107,0.05)' : undefined }}
            placeholder="At least 6 characters"
            autoComplete="new-password"
            aria-invalid={!!errors.password}
          />
          {errors.password && <p className="error-message">✕ {errors.password}</p>}
        </div>

        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
          <label htmlFor="signup-confirm" style={{ display: 'block', marginBottom: '8px', fontWeight: 600, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted)' }}>
            Confirm Password
          </label>
          <input
            id="signup-confirm"
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="input-field"
            style={{ borderColor: errors.confirmPassword ? 'var(--red)' : undefined, background: errors.confirmPassword ? 'rgba(255,107,107,0.05)' : undefined }}
            placeholder="Confirm your password"
            autoComplete="new-password"
            aria-invalid={!!errors.confirmPassword}
          />
          {errors.confirmPassword && <p className="error-message">✕ {errors.confirmPassword}</p>}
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
              Creating Account...
            </>
          ) : (
            '🚀 Sign Up'
          )}
        </button>

        <div style={{ textAlign: 'center', marginTop: 'var(--spacing-lg)', fontSize: '13px', color: 'var(--muted)' }}>
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            style={{
              background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer',
              fontWeight: 700, textDecoration: 'underline', transition: 'all 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.opacity = '0.8'; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
          >
            Login here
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
        .signup-bg {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at 20% 20%, rgba(79,142,247,0.25), transparent 50%),
            radial-gradient(circle at 80% 40%, rgba(124,92,252,0.25), transparent 45%),
            radial-gradient(circle at 50% 80%, rgba(62,207,142,0.18), transparent 55%),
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

export default SignUp;
