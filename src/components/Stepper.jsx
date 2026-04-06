const STEPS = [
  { id: 1, label: 'Personal',    icon: '👤' },
  { id: 2, label: 'Address',     icon: '📍' },
  { id: 3, label: 'Loan Type',   icon: '💰' },
  { id: 4, label: 'Financial',   icon: '🏦' },
  { id: 5, label: 'Documents',   icon: '📂' },
  { id: 6, label: 'Signature',   icon: '✍️' },
  { id: 7, label: 'Eligibility', icon: '🎯' },
  { id: 8, label: 'Review',      icon: '✅' },
];

export default function Stepper({ currentStep }) {
  const pct = ((currentStep - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="stepper-container">
      {/* ── Progress Bar ────────────────────────────────────────── */}
      <div style={{
        position: 'relative',
        height: '4px',
        background: 'var(--border-subtle)',
        borderRadius: '2px',
        marginBottom: '24px',
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${pct}%`,
          background: 'var(--gradient-brand)',
          borderRadius: '2px',
          transition: 'width 0.4s cubic-bezier(0.4,0,0.2,1)',
          boxShadow: '0 0 12px rgba(59,130,246,0.6)',
        }} />
      </div>

      {/* ── Step Circles ─────────────────────────────────────────── */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '4px',
      }}>
        {STEPS.map((step) => {
          const done   = currentStep > step.id;
          const active = currentStep === step.id;

          return (
            <div key={step.id} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              flex: '0 0 auto',
              minWidth: '60px',
            }}>
              {/* Circle */}
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: done ? '16px' : '13px',
                fontWeight: '700',
                transition: 'all 0.3s ease',
                ...(done ? {
                  background: 'var(--gradient-success)',
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(16,185,129,0.4)',
                } : active ? {
                  background: 'var(--gradient-brand)',
                  color: 'white',
                  boxShadow: '0 4px 12px rgba(59,130,246,0.5)',
                  animation: 'pulse-glow 2s ease infinite',
                } : {
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-subtle)',
                }),
              }}>
                {done ? '✓' : active ? step.icon : step.id}
              </div>

              {/* Label */}
              <span style={{
                fontSize: '10px',
                fontWeight: active ? '600' : '400',
                color: done ? 'var(--accent-green)' : active ? '#60a5fa' : 'var(--text-muted)',
                textAlign: 'center',
                whiteSpace: 'nowrap',
                transition: 'color 0.3s',
              }}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* ── Step Counter ─────────────────────────────────────────── */}
      <div style={{
        textAlign: 'center',
        marginTop: '16px',
        fontSize: '13px',
        color: 'var(--text-muted)',
      }}>
        Step <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{currentStep}</span> of <span style={{ fontWeight: 600 }}>{STEPS.length}</span>
      </div>
    </div>
  );
}
