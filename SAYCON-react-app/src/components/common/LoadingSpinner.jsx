const LoadingSpinner = ({ 
  size = "40px", 
  fullScreen = true, 
  message = "Loading...",
  variant = "spinner" 
}) => {
  const spinnerContainerStyle = {
    display: fullScreen ? 'flex' : 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: fullScreen ? '100vh' : 'auto',
    width: '100%',
    flexDirection: 'column',
    gap: '16px',
    background: fullScreen ? 'var(--bg)' : 'transparent',
  };

  return (
    <div style={spinnerContainerStyle}>
      {/* Spinner Variant */}
      {variant === "spinner" && (
        <div style={{
          border: `3px solid rgba(79,142,247,0.2)`,
          borderTop: `3px solid var(--accent)`,
          borderRadius: '50%',
          width: size,
          height: size,
          animation: 'loading-spin 0.8s linear infinite',
        }} />
      )}

      {/* Pulse Variant */}
      {variant === "pulse" && (
        <div style={{
          width: size,
          height: size,
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent2) 100%)',
          animation: 'loading-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }} />
      )}

      {/* Dots Variant */}
      {variant === "dots" && (
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--accent)',
                animation: `loading-bounce 1.4s infinite`,
                animationDelay: `${i * 0.16}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Bar Variant */}
      {variant === "bar" && (
        <div style={{
          width: size,
          height: '4px',
          borderRadius: '2px',
          background: 'rgba(79,142,247,0.2)',
          overflow: 'hidden',
          position: 'relative',
        }}>
          <div style={{
            height: '100%',
            background: 'linear-gradient(90deg, transparent, var(--accent), transparent)',
            animation: 'loading-bar 2s infinite',
          }} />
        </div>
      )}

      {message && (
        <div style={{
          color: 'var(--muted)',
          fontSize: '14px',
          fontWeight: 500,
          marginTop: '8px',
        }}>
          {message}
        </div>
      )}

      <style>{`
        @keyframes loading-spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes loading-pulse {
          0%, 100% { 
            opacity: 0.4;
            transform: scale(0.8);
          }
          50% { 
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes loading-bounce {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes loading-bar {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          @keyframes loading-spin,
          @keyframes loading-pulse,
          @keyframes loading-bounce,
          @keyframes loading-bar {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;