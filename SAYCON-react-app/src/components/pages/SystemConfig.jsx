export default function Settings() {
  return (
    <div style={{
      minHeight: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '40px',
      background: `radial-gradient(circle at 25% 20%, rgba(255, 50, 50, 0.24), transparent 55%),
                   radial-gradient(circle at 80% 25%, rgba(0, 0, 0, 0.7), transparent 55%),
                   repeating-linear-gradient(120deg, rgba(0,0,0,0.35) 0 3px, rgba(255,0,0,0.25) 3px 6px, transparent 6px 12px),
                   repeating-linear-gradient(60deg, rgba(0,0,0,0.35) 0 3px, rgba(255,0,0,0.25) 3px 6px, transparent 6px 12px)`,
      borderRadius: '20px',
      color: 'white',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 0 40px rgba(255, 0, 0, 0.25)'
    }}>
      <div style={{ maxWidth: '640px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <h1 style={{ fontSize: '42px', marginBottom: '18px', letterSpacing: '0.08em', textShadow: '0 0 18px rgba(255,0,0,0.8)' }}>
          Settings
        </h1>
        <p style={{ fontSize: '16px', marginBottom: '12px', opacity: 0.85 }}>
          This section is reserved for future admin settings.
        </p>
        <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)' }}>
          (Admin only)
        </p>
      </div>

      <div style={{
        position: 'absolute',
        top: '12%',
        left: '-10%',
        fontSize: '140px',
        color: 'rgba(255,255,255,0.08)',
        transform: 'rotate(-15deg)',
        userSelect: 'none',
        pointerEvents: 'none'
      }}>
        ☁️ ☁️
      </div>

      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '-5%',
        fontSize: '120px',
        color: 'rgba(255,255,255,0.06)',
        transform: 'rotate(10deg)',
        userSelect: 'none',
        pointerEvents: 'none'
      }}>
        ☁️
      </div>
    </div>
  );
}
