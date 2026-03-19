import { useState } from 'react';

// Reusable ErrorDisplay component with multiple variants
const ErrorDisplay = ({
  error,
  onRetry,
  isRetrying = false,
  variant = 'card',
  title = 'Something went wrong',
  message = null
}) => {
  const [showDetails, setShowDetails] = useState(false);

  const errorMessage = message || error?.message || 'An unexpected error occurred';
  const errorDetails = error?.details || error?.stack || null;

  const baseStyles = {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  };

  const variants = {
    banner: {
      ...baseStyles,
      background: 'rgba(239,68,68,0.1)',
      border: '1px solid rgba(239,68,68,0.3)',
      color: 'var(--red)',
      padding: '16px',
      borderRadius: '8px',
      marginBottom: 'var(--spacing-lg)',
    },
    card: {
      ...baseStyles,
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      color: 'var(--text)',
      padding: '24px',
      borderRadius: 'var(--radius)',
      textAlign: 'center',
    },
    inline: {
      ...baseStyles,
      color: 'var(--red)',
      fontSize: '14px',
      padding: '8px 0',
    },
    fullscreen: {
      ...baseStyles,
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'var(--background)',
      color: 'var(--text)',
      padding: 'var(--spacing-xl)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
    },
  };

  const style = variants[variant] || variants.card;

  return (
    <div style={style}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: variant === 'fullscreen' ? '64px' : '32px',
          marginBottom: '12px',
          opacity: 0.7
        }}>
          ⚠️
        </div>
        <h3 style={{
          fontSize: variant === 'inline' ? '14px' : '18px',
          fontWeight: 600,
          margin: '0 0 8px 0',
          color: 'var(--red)',
        }}>
          {title}
        </h3>
        <p style={{
          fontSize: '14px',
          color: 'var(--muted)',
          margin: 0,
          lineHeight: 1.5,
        }}>
          {errorMessage}
        </p>
      </div>

      {errorDetails && (
        <div>
          <button
            onClick={() => setShowDetails(!showDetails)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent)',
              fontSize: '13px',
              cursor: 'pointer',
              textDecoration: 'underline',
              padding: 0,
            }}
          >
            {showDetails ? 'Hide details' : 'Show details'}
          </button>
          {showDetails && (
            <pre style={{
              background: 'var(--surface2)',
              border: '1px solid var(--border)',
              borderRadius: '4px',
              padding: '12px',
              marginTop: '8px',
              fontSize: '12px',
              color: 'var(--muted)',
              overflow: 'auto',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word',
            }}>
              {errorDetails}
            </pre>
          )}
        </div>
      )}

      {onRetry && (
        <div style={{ textAlign: 'center' }}>
          <button
            onClick={onRetry}
            disabled={isRetrying}
            style={{
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              padding: '10px 20px',
              fontSize: '14px',
              fontWeight: 600,
              cursor: isRetrying ? 'not-allowed' : 'pointer',
              opacity: isRetrying ? 0.7 : 1,
              transition: 'all 0.2s',
            }}
          >
            {isRetrying ? 'Retrying...' : 'Try Again'}
          </button>
        </div>
      )}
    </div>
  );
};

export default ErrorDisplay;