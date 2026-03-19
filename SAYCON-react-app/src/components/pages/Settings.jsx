export default function Settings() {
  return (
    <div style={{
      minHeight: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 'var(--spacing-lg)',
      background: `linear-gradient(30deg, rgba(255,0,0,0.08) 25%, transparent 25%, transparent 75%, rgba(255,0,0,0.08) 75%, rgba(255,0,0,0.08) 100%),
                   linear-gradient(150deg, rgba(255,0,0,0.08) 25%, transparent 25%, transparent 75%, rgba(255,0,0,0.08) 75%, rgba(255,0,0,0.08) 100%),
                   radial-gradient(circle at 20% 20%, rgba(255,0,0,0.35), transparent 40%),
                   radial-gradient(circle at 80% 15%, rgba(255,255,255,0.14), transparent 45%),
                   #0b0b0f`,
      backgroundSize: '60px 104px, 60px 104px, auto, auto, auto',
      borderRadius: '20px',
      color: 'white',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: '0 0 40px rgba(255, 0, 0, 0.35)'
    }}>
      <div style={{ maxWidth: '640px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <h1 style={{ fontSize: 'clamp(28px, 8vw, 44px)', marginBottom: '18px', letterSpacing: '0.08em', textShadow: '0 0 20px rgba(255,0,0,0.8)' }}>
          Settings
        </h1>
        <p style={{ fontSize: '16px', marginBottom: '12px', opacity: 0.85 }}>
          For future use
        </p>
      </div>

      <div style={{
        position: 'absolute',
        top: '14%',
        left: '-10%',
        fontSize: 'clamp(80px, 15vw, 140px)',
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
        fontSize: 'clamp(60px, 12vw, 120px)',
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
