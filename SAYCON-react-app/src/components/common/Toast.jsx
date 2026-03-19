import { useState, useEffect } from 'react';

export default function Toast({ message, type = 'success', duration = 3000, onClose }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose && onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  if (!isVisible) return null;

  const colors = {
    success: { bg: 'rgba(77, 217, 124, 0.15)', border: 'rgba(77, 217, 124, 0.3)', text: 'var(--green)', icon: '✓' },
    error: { bg: 'rgba(255, 107, 107, 0.15)', border: 'rgba(255, 107, 107, 0.3)', text: 'var(--red)', icon: '✕' },
    warning: { bg: 'rgba(255, 217, 102, 0.15)', border: 'rgba(255, 217, 102, 0.3)', text: 'var(--yellow)', icon: '⚠' },
    info: { bg: 'rgba(91, 158, 247, 0.15)', border: 'rgba(91, 158, 247, 0.3)', text: 'var(--accent)', icon: 'ℹ' }
  };

  const config = colors[type] || colors.info;

  return (
    <div style={{
      position: 'fixed',
      top: '24px',
      right: '24px',
      background: config.bg,
      border: `1px solid ${config.border}`,
      color: config.text,
      padding: '12px 16px',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      zIndex: '9999',
      animation: 'slideDown 0.3s ease',
      maxWidth: '400px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
    }}>
      <span style={{ fontSize: '16px' }}>{config.icon}</span>
      <span style={{ fontSize: '13px', fontWeight: '500' }}>{message}</span>
      <button
        onClick={() => {
          setIsVisible(false);
          onClose && onClose();
        }}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'inherit',
          cursor: 'pointer',
          fontSize: '16px',
          marginLeft: '8px',
          padding: '0',
          transition: 'all 0.2s'
        }}
        onMouseEnter={e => { e.currentTarget.style.opacity = '0.7'; }}
        onMouseLeave={e => { e.currentTarget.style.opacity = '1'; }}
      >
        ✕
      </button>
    </div>
  );
}
