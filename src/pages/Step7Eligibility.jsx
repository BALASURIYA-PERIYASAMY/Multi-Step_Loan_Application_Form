import { useEffect, useState } from 'react';
import { useFormContext } from '../context/FormContext';
import { checkEligibility } from '../utils/eligibility';
import FormNavigation from '../components/FormNavigation';

function ScoreBar({ label, value, color }) {
  return (
    <div style={{ marginBottom: '12px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
        <span style={{ color: 'var(--text-secondary)' }}>{label}</span>
        <span style={{ fontWeight: 600, color }}>{value}/100</span>
      </div>
      <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${value}%`, background: color,
          borderRadius: '3px', transition: 'width 1.2s ease',
          boxShadow: `0 0 8px ${color}60`,
        }} />
      </div>
    </div>
  );
}

export default function Step7Eligibility() {
  const { formData, updateFormData, nextStep, prevStep } = useFormContext();
  const [result, setResult]         = useState(null);
  const [checking, setChecking]     = useState(true);
  const [visible, setVisible]       = useState(false);

  useEffect(() => {
    // Simulate async check
    const t1 = setTimeout(() => {
      const res = checkEligibility(formData);
      setResult(res);
      updateFormData({ eligibilityResult: res });
      setChecking(false);
    }, 2000);
    const t2 = setTimeout(() => setVisible(true), 2200);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const statusConfig = {
    Approved:    { icon: '🎉', color: '#10b981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.25)', label: 'Congratulations! You\'re Approved' },
    Conditional: { icon: '⚠️', color: '#f59e0b', bg: 'rgba(245,158,11,0.08)', border: 'rgba(245,158,11,0.25)', label: 'Conditional Approval' },
    Rejected:    { icon: '❌', color: '#ef4444', bg: 'rgba(239,68,68,0.08)',   border: 'rgba(239,68,68,0.25)',  label: 'Application Not Eligible' },
  };

  const cfg = result ? statusConfig[result.status] : null;

  return (
    <div className="glass-card" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>🎯 Eligibility Check</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          We're analysing your profile against our lending criteria.
        </p>
      </div>

      {/* ── Loading State ── */}
      {checking && (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
          <div className="spinner" style={{ width: 32, height: 32, margin: '0 auto 16px', borderWidth: 3 }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>Analysing your profile…</p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', marginTop: '20px' }}>
            {['Credit score', 'Income', 'Loan ratio', 'Age criteria'].map((item, i) => (
              <span key={i} className="badge badge-blue shimmer" style={{ fontSize: '11px' }}>{item}</span>
            ))}
          </div>
        </div>
      )}

      {/* ── Result ── */}
      {!checking && result && (
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.5s ease' }}>

          {/* Status Card */}
          <div style={{
            padding: '28px', borderRadius: '16px', textAlign: 'center', marginBottom: '28px',
            background: cfg.bg, border: `1.5px solid ${cfg.border}`,
          }}>
            <div style={{ fontSize: '52px', marginBottom: '12px' }} className="animate-bounce-in">{cfg.icon}</div>
            <h2 style={{ fontSize: '22px', fontWeight: 700, color: cfg.color, marginBottom: '8px' }}>{cfg.label}</h2>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              background: `${cfg.color}22`, border: `1px solid ${cfg.color}44`,
              borderRadius: '20px', padding: '6px 16px', fontSize: '13px', color: cfg.color, fontWeight: 600,
            }}>
              Eligibility Score: {result.score}/100
            </div>
          </div>

          {/* Metrics Grid */}
          {result.status !== 'Rejected' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px,1fr))', gap: '16px', marginBottom: '28px' }}>
              {[
                { label: 'Max Eligible Amount', value: `₹${result.maxAmount.toLocaleString('en-IN')}`, icon: '💰', color: '#60a5fa' },
                { label: 'Interest Rate (p.a.)', value: `${result.interestRate}%`, icon: '📊', color: '#34d399' },
                { label: 'Estimated Monthly EMI', value: result.emi > 0 ? `₹${result.emi.toLocaleString('en-IN')}` : 'N/A', icon: '📅', color: '#a78bfa' },
              ].map((m) => (
                <div key={m.label} className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
                  <div style={{ fontSize: '28px', marginBottom: '8px' }}>{m.icon}</div>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: m.color, marginBottom: '4px' }}>{m.value}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Score Breakdown */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Score Breakdown
            </h3>
            <ScoreBar label="Income Score"       value={result.breakdown.salary}      color="#60a5fa" />
            <ScoreBar label="Credit Score"       value={result.breakdown.creditScore} color="#34d399" />
            <ScoreBar label="Age Score"          value={result.breakdown.age}         color="#a78bfa" />
            <ScoreBar label="Employment Profile" value={result.breakdown.employment}  color="#fbbf24" />
            <ScoreBar label="Loan-to-Income"     value={result.breakdown.loanRatio}   color="#f97316" />
          </div>

          {/* Rejection Reasons */}
          {result.reasons?.length > 0 && (
            <div style={{
              padding: '16px', borderRadius: '10px',
              background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)',
            }}>
              <p style={{ fontSize: '13px', fontWeight: 600, color: '#f87171', marginBottom: '10px' }}>Factors affecting eligibility:</p>
              {result.reasons.map((r, i) => (
                <p key={i} style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', gap: '8px', marginBottom: '6px' }}>
                  <span>•</span> {r}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      <FormNavigation onNext={nextStep} onPrev={prevStep} nextLabel="Review Application" />
    </div>
  );
}
