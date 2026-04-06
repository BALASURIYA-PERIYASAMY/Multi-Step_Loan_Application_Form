import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getApplications } from '../services/fakeApi';
import { useFormContext } from '../context/FormContext';

const STATUS_COLORS = {
  'Under Review': { color: '#fbbf24', bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.3)' },
  'Approved':     { color: '#10b981', bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.3)' },
  'Rejected':     { color: '#ef4444', bg: 'rgba(239,68,68,0.12)',  border: 'rgba(239,68,68,0.3)'  },
};

const LOAN_ICONS = {
  personal: '💳', home: '🏠', business: '🏢', education: '🎓', vehicle: '🚗',
};

export default function Dashboard() {
  const navigate   = useNavigate();
  const { resetForm } = useFormContext();
  const [apps, setApps] = useState([]);

  useEffect(() => {
    setApps(getApplications());
  }, []);

  const stats = {
    total:    apps.length,
    approved: apps.filter(a => a.formData?.eligibilityResult?.status === 'Approved').length,
    pending:  apps.filter(a => a.status === 'Under Review').length,
    totalAmount: apps.reduce((acc, a) => acc + Number(a.formData?.loanAmount || 0), 0),
  };

  const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

  return (
    <div>
      {/* ── Header ───────────────────────────────────────────────────── */}
      <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '26px', fontWeight: 800, marginBottom: '4px' }}>📊 My Applications</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Track and manage all your loan applications.</p>
        </div>
        <button className="btn-primary" onClick={() => { resetForm(); navigate('/'); }}>
          + New Application
        </button>
      </div>

      {/* ── Stats Row ────────────────────────────────────────────────── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px,1fr))', gap: '16px', marginBottom: '32px' }}>
        {[
          { icon: '📋', label: 'Total Applications', value: stats.total, color: '#60a5fa' },
          { icon: '✅', label: 'Approved',            value: stats.approved, color: '#34d399' },
          { icon: '⏳', label: 'Under Review',        value: stats.pending, color: '#fbbf24' },
          { icon: '💰', label: 'Total Amount Applied', value: stats.totalAmount > 0 ? `₹${stats.totalAmount.toLocaleString('en-IN')}` : '₹0', color: '#a78bfa' },
        ].map((s) => (
          <div key={s.label} className="glass-card glass-card-hover" style={{ padding: '20px', cursor: 'default' }}>
            <div style={{ fontSize: '28px', marginBottom: '10px' }}>{s.icon}</div>
            <div style={{ fontSize: '22px', fontWeight: 800, color: s.color, marginBottom: '4px' }}>{s.value}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* ── Applications List ─────────────────────────────────────────── */}
      {apps.length === 0 ? (
        <div className="glass-card" style={{ padding: '64px 32px', textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '16px' }}>📭</div>
          <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>No Applications Yet</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '28px' }}>
            Start your first loan application and track it here.
          </p>
          <button className="btn-primary" onClick={() => { resetForm(); navigate('/'); }}>
            🚀 Apply Now
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {apps.map((app) => {
            const loanType = app.formData?.loanType || 'personal';
            const eligibility = app.formData?.eligibilityResult;
            const statusCfg = STATUS_COLORS[app.status] || STATUS_COLORS['Under Review'];

            return (
              <div key={app.id} className="glass-card glass-card-hover" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
                  {/* Left */}
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: '12px', fontSize: '22px',
                      background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                      {LOAN_ICONS[loanType] || '💰'}
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
                        <span style={{ fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)' }}>
                          {app.formData?.fullName || 'Applicant'}
                        </span>
                        <span style={{
                          padding: '2px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600,
                          background: statusCfg.bg, color: statusCfg.color, border: `1px solid ${statusCfg.border}`,
                        }}>
                          {app.status}
                        </span>
                        {eligibility && (
                          <span className={`badge ${eligibility.status === 'Approved' ? 'badge-green' : eligibility.status === 'Conditional' ? 'badge-amber' : 'badge-red'}`} style={{ fontSize: '11px' }}>
                            {eligibility.status}
                          </span>
                        )}
                      </div>
                      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                          📋 <span style={{ color: '#60a5fa', fontWeight: 600, letterSpacing: '1px' }}>{app.id}</span>
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                          🕒 {formatDate(app.submittedAt)}
                        </span>
                        {app.formData?.loanAmount && (
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                            💰 ₹{Number(app.formData.loanAmount).toLocaleString('en-IN')}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right — Actions */}
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexShrink: 0 }}>
                    {eligibility && eligibility.maxAmount > 0 && (
                      <div style={{ textAlign: 'right', marginRight: '8px' }}>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Eligible up to</div>
                        <div style={{ fontSize: '15px', fontWeight: 700, color: '#34d399' }}>₹{eligibility.maxAmount.toLocaleString('en-IN')}</div>
                      </div>
                    )}
                    <button
                      className="btn-secondary"
                      style={{ fontSize: '12px', padding: '8px 14px' }}
                      onClick={() => {
                        alert(`Application Details:\n\nID: ${app.id}\nApplicant: ${app.formData?.fullName}\nLoan Type: ${loanType}\nAmount: ₹${app.formData?.loanAmount}\nStatus: ${app.status}\nSubmitted: ${formatDate(app.submittedAt)}`);
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
