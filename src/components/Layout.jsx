import { Link, useLocation } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import Stepper from './Stepper';

export default function Layout({ children, showStepper = true }) {
  const { saveIndicator, currentStep, resetForm } = useFormContext();
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* ── Header ──────────────────────────────────────────────────── */}
      <header style={{
        background: 'rgba(5,11,24,0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '16px 24px',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: 36, height: 36, borderRadius: '10px',
            background: 'var(--gradient-brand)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '18px', boxShadow: '0 4px 12px rgba(59,130,246,0.4)',
          }}>🏦</div>
          <div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>LoanSwift</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Instant Loan Applications</div>
          </div>
        </Link>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          {/* Auto-save badge */}
          {saveIndicator && (
            <div className="badge badge-green animate-fade-in" style={{ fontSize: '11px' }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V7l-4-4zM12 19a3 3 0 110-6 3 3 0 010 6zm3-10H5V5h10v4z"/>
              </svg>
              Auto-saved
            </div>
          )}

          {/* Dashboard link */}
          {!isDashboard && (
            <Link to="/dashboard" style={{
              fontSize: '13px', fontWeight: 500,
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              padding: '7px 14px',
              borderRadius: '8px',
              border: '1px solid var(--border-subtle)',
              transition: 'var(--transition)',
            }}
            onMouseEnter={e => { e.target.style.color='var(--text-primary)'; e.target.style.borderColor='rgba(255,255,255,0.15)'; }}
            onMouseLeave={e => { e.target.style.color='var(--text-secondary)'; e.target.style.borderColor='var(--border-subtle)'; }}
            >
              📊 Dashboard
            </Link>
          )}

          {/* Reset button */}
          {!isDashboard && (
            <button
              onClick={() => { if (window.confirm('Reset all form data? This cannot be undone.')) resetForm(); }}
              style={{
                fontSize: '13px',
                color: 'var(--text-muted)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '7px',
                borderRadius: '8px',
                transition: 'var(--transition)',
              }}
              title="Reset form"
            >
              🔄
            </button>
          )}
        </div>
      </header>

      {/* ── Main ────────────────────────────────────────────────────── */}
      <main style={{ flex: 1, padding: '32px 16px', maxWidth: '900px', margin: '0 auto', width: '100%' }}>
        {/* Stepper (only during form steps) */}
        {showStepper && !isDashboard && (
          <div className="glass-card" style={{ padding: '24px', marginBottom: '28px' }}>
            <Stepper currentStep={currentStep} />
          </div>
        )}

        {/* Page content with animation */}
        <div className="animate-fade-in-up">
          {children}
        </div>
      </main>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <footer style={{
        textAlign: 'center',
        padding: '20px',
        borderTop: '1px solid var(--border-subtle)',
        fontSize: '12px',
        color: 'var(--text-muted)',
      }}>
        © 2025 LoanSwift · Secure 256-bit encrypted · RBI Registered NBFC
      </footer>
    </div>
  );
}
