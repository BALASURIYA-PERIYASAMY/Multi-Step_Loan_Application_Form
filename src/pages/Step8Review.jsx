import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useFormContext } from '../context/FormContext';
import { submitApplication } from '../services/fakeApi';
import FormNavigation from '../components/FormNavigation';

function SummarySection({ title, icon, rows }) {
  return (
    <div style={{ marginBottom: '24px' }}>
      <h3 style={{
        fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)',
        textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px',
        display: 'flex', alignItems: 'center', gap: '8px',
      }}>
        {icon} {title}
      </h3>
      <div className="glass-card" style={{ padding: '16px 20px' }}>
        {rows.map(([label, value]) => value ? (
          <div className="summary-row" key={label}>
            <span className="summary-label">{label}</span>
            <span className="summary-value">{value}</span>
          </div>
        ) : null)}
      </div>
    </div>
  );
}

export default function Step8Review() {
  const { formData, resetForm, prevStep } = useFormContext();
  const navigate   = useNavigate();
  const [loading,  setLoading]  = useState(false);
  const [success,  setSuccess]  = useState(false);
  const [appId,    setAppId]    = useState('');

  const result = formData.eligibilityResult;
  const loanTypeLabel = { personal: 'Personal Loan', home: 'Home Loan', business: 'Business Loan', education: 'Education Loan', vehicle: 'Vehicle Loan' }[formData.loanType] || formData.loanType;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await submitApplication(formData);
      setAppId(res.applicationId);
      setSuccess(true);
    } catch (e) {
      alert('Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // ── Success Screen ────────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="glass-card animate-bounce-in" style={{ padding: '48px 32px', textAlign: 'center' }}>
        <div style={{ fontSize: '72px', marginBottom: '20px' }}>🎊</div>
        <h1 style={{ fontSize: '26px', fontWeight: 800, marginBottom: '10px' }}>Application Submitted!</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', fontSize: '15px' }}>
          Your loan application has been successfully submitted for review.
        </p>

        <div style={{
          display: 'inline-block', padding: '14px 28px', borderRadius: '12px',
          background: 'rgba(59,130,246,0.1)', border: '1.5px solid rgba(59,130,246,0.3)',
          marginBottom: '32px',
        }}>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Application ID</p>
          <p style={{ fontSize: '20px', fontWeight: 700, color: '#60a5fa', letterSpacing: '2px' }}>{appId}</p>
        </div>

        <div style={{
          padding: '16px', borderRadius: '10px',
          background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)',
          textAlign: 'left', marginBottom: '32px', fontSize: '13px', color: 'var(--text-secondary)',
        }}>
          <p>✓ &nbsp;Our team will review your application within <strong style={{ color: 'var(--text-primary)' }}>2–3 business days</strong>.</p>
          <p style={{ marginTop: '6px' }}>✓ &nbsp;You will receive an SMS and email at <strong style={{ color: '#60a5fa' }}>{formData.email}</strong>.</p>
          <p style={{ marginTop: '6px' }}>✓ &nbsp;Keep your Application ID handy for future reference.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={() => { resetForm(); navigate('/'); }}>
            🏠 Apply for Another Loan
          </button>
          <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
            📊 View Dashboard
          </button>
        </div>
      </div>
    );
  }

  // ── Review Screen ─────────────────────────────────────────────────────────
  return (
    <div className="glass-card" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>✅ Review & Submit</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Please review all details before submitting. Click any section to edit.
        </p>
      </div>

      <SummarySection title="Personal Details" icon="👤" rows={[
        ['Full Name',   formData.fullName],
        ['Date of Birth', formData.dob],
        ['Gender',      formData.gender],
        ['Email',       formData.email],
        ['Mobile',      formData.phone],
        ['PAN',         formData.pan],
        ['Aadhaar',     formData.aadhaar ? `••••••` + formData.aadhaar.slice(-4) : ''],
      ]} />

      <SummarySection title="Address" icon="📍" rows={[
        ['Current Address', `${formData.currentAddress}, ${formData.currentCity}, ${formData.currentState} - ${formData.currentPIN}`],
        ['Permanent Address', formData.sameAsCurrent ? 'Same as current' : `${formData.permanentAddress}, ${formData.permanentCity}, ${formData.permanentState} - ${formData.permanentPIN}`],
      ]} />

      <SummarySection title="Loan Details" icon="💰" rows={[
        ['Loan Type',    loanTypeLabel],
        ['Loan Amount',  formData.loanAmount ? `₹${Number(formData.loanAmount).toLocaleString('en-IN')}` : ''],
        ['Tenure',       formData.loanTenure ? `${formData.loanTenure} months` : ''],
        ['Purpose',      formData.loanPurpose],
        ['Employment',   formData.employmentType],
        ['Monthly Income', formData.monthlyIncome ? `₹${Number(formData.monthlyIncome).toLocaleString('en-IN')}` : ''],
        ['Business Name', formData.businessName],
        ['GST Number',   formData.gstNumber],
      ]} />

      <SummarySection title="Financial" icon="🏦" rows={[
        ['Credit Score', formData.creditScore],
        ['Bank',        formData.bankName],
        ['IFSC Code',   formData.ifscCode],
      ]} />

      <SummarySection title="Documents" icon="📂" rows={[
        ['PAN Card',     formData.panCardFileName    || '❌ Not uploaded'],
        ['Aadhaar Card', formData.aadhaarFileName    || '❌ Not uploaded'],
        ['Income Proof', formData.incomeProofFileName || '❌ Not uploaded'],
        ['E-Signature',  formData.signatureData ? '✓ Captured' : '❌ Not signed'],
      ]} />

      {/* Eligibility Summary */}
      {result && (
        <div style={{
          padding: '20px', borderRadius: '12px', marginBottom: '24px',
          background: result.status === 'Approved' ? 'rgba(16,185,129,0.06)' : result.status === 'Conditional' ? 'rgba(245,158,11,0.06)' : 'rgba(239,68,68,0.06)',
          border: `1px solid ${result.status === 'Approved' ? 'rgba(16,185,129,0.2)' : result.status === 'Conditional' ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)'}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Eligibility Status</p>
              <p style={{ fontSize: '18px', fontWeight: 700, color: result.status === 'Approved' ? '#10b981' : result.status === 'Conditional' ? '#f59e0b' : '#ef4444' }}>
                {result.status === 'Approved' ? '🎉' : result.status === 'Conditional' ? '⚠️' : '❌'} {result.status}
              </p>
            </div>
            {result.maxAmount > 0 && (
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Eligible Up To</p>
                <p style={{ fontSize: '18px', fontWeight: 700, color: '#60a5fa' }}>₹{result.maxAmount.toLocaleString('en-IN')}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Terms */}
      <div style={{
        padding: '14px 16px', borderRadius: '10px', marginBottom: '8px',
        background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-subtle)',
        fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.7,
      }}>
        By submitting this application, you confirm that all provided information is accurate and you agree to our Terms of Service and Privacy Policy. False information may lead to rejection or legal action.
      </div>
      <FormNavigation onSubmit={handleSubmit} onPrev={prevStep} isLast={true} loading={loading} />
    </div>
  );
}
