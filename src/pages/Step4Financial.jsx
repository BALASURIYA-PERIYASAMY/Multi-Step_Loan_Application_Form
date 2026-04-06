import { useForm } from 'react-hook-form';
import { useFormContext } from '../context/FormContext';
import { validateIFSC } from '../utils/validation';
import FormNavigation from '../components/FormNavigation';

const CREDIT_RANGES = [
  { label: 'Excellent (800+)',   value: '825', color: '#10b981' },
  { label: 'Very Good (750–799)', value: '775', color: '#34d399' },
  { label: 'Good (700–749)',     value: '725', color: '#fbbf24' },
  { label: 'Fair (650–699)',     value: '675', color: '#f97316' },
  { label: 'Poor (600–649)',     value: '625', color: '#ef4444' },
  { label: 'Bad (Below 600)',    value: '550', color: '#dc2626' },
];

const BANKS = [
  'State Bank of India', 'HDFC Bank', 'ICICI Bank', 'Axis Bank',
  'Punjab National Bank', 'Bank of Baroda', 'Canara Bank', 'Kotak Mahindra Bank',
  'IndusInd Bank', 'Yes Bank', 'IDFC First Bank', 'Federal Bank', 'Other',
];

export default function Step4Financial() {
  const { formData, updateFormData, nextStep, prevStep } = useFormContext();

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      creditScore:   formData.creditScore,
      bankName:      formData.bankName,
      accountNumber: formData.accountNumber,
      ifscCode:      formData.ifscCode,
    },
  });

  const selectedCredit = watch('creditScore');

  const onSubmit = (data) => {
    updateFormData(data);
    nextStep();
  };

  return (
    <div className="glass-card" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>🏦 Financial Details</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Your credit profile and banking information for loan processing.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Credit Score */}
        <div className="form-group">
          <label className="form-label">Credit Score (CIBIL) <span className="required">*</span></label>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
            Don't know your score? Select the nearest range.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px,1fr))', gap: '10px' }}>
            {CREDIT_RANGES.map((cr) => {
              const active = selectedCredit === cr.value;
              return (
                <label key={cr.value} style={{
                  display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 14px',
                  borderRadius: '10px', border: `1.5px solid ${active ? cr.color : 'var(--border-subtle)'}`,
                  background: active ? `${cr.color}18` : 'transparent',
                  cursor: 'pointer', transition: 'var(--transition)',
                }}>
                  <input type="radio" value={cr.value}
                    {...register('creditScore', { required: 'Please select credit score range' })}
                    style={{ display: 'none' }}
                  />
                  <div style={{
                    width: 12, height: 12, borderRadius: '50%', flexShrink: 0,
                    background: cr.color, boxShadow: active ? `0 0 8px ${cr.color}` : 'none',
                    transition: 'box-shadow 0.2s',
                  }} />
                  <span style={{ fontSize: '13px', fontWeight: active ? 600 : 400, color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                    {cr.label}
                  </span>
                </label>
              );
            })}
          </div>
          {errors.creditScore && <p className="form-error" style={{ marginTop: 8 }}>⚠ {errors.creditScore.message}</p>}
        </div>

        <div className="divider" />

        <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Bank Account Details
        </h3>

        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Bank Name <span className="required">*</span></label>
            <select className={`form-select ${errors.bankName ? 'error' : ''}`}
              {...register('bankName', { required: 'Bank name is required' })}
            >
              <option value="">Select bank</option>
              {BANKS.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
            {errors.bankName && <p className="form-error">⚠ {errors.bankName.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Account Number <span className="required">*</span></label>
            <input type="password" className={`form-input ${errors.accountNumber ? 'error' : ''}`}
              placeholder="Enter account number"
              {...register('accountNumber', {
                required: 'Account number is required',
                minLength: { value: 9, message: 'Account number too short' },
              })}
            />
            {errors.accountNumber && <p className="form-error">⚠ {errors.accountNumber.message}</p>}
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">IFSC Code <span className="required">*</span></label>
          <input className={`form-input ${errors.ifscCode ? 'error' : ''}`}
            placeholder="e.g. SBIN0000123"
            style={{ textTransform: 'uppercase' }}
            {...register('ifscCode', {
              required: 'IFSC code is required',
              validate: (v) => validateIFSC(v) || 'Enter a valid IFSC code (e.g. SBIN0000123)',
            })}
          />
          {errors.ifscCode && <p className="form-error">⚠ {errors.ifscCode.message}</p>}
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
            Found on your cheque book or bank passbook
          </p>
        </div>

        <FormNavigation onNext={handleSubmit(onSubmit)} onPrev={prevStep} />
      </form>
    </div>
  );
}
