import { useForm } from 'react-hook-form';
import { useFormContext } from '../context/FormContext';
import FormNavigation from '../components/FormNavigation';

const LOAN_TYPES = [
  { id: 'personal',  label: 'Personal Loan',  icon: '💳', desc: 'For personal expenses, travel, weddings etc.' },
  { id: 'home',      label: 'Home Loan',       icon: '🏠', desc: 'Purchase or construct your dream home' },
  { id: 'business',  label: 'Business Loan',   icon: '🏢', desc: 'Fund your business growth or startup' },
  { id: 'education', label: 'Education Loan',  icon: '🎓', desc: 'Finance your higher education goals' },
  { id: 'vehicle',   label: 'Vehicle Loan',    icon: '🚗', desc: 'Buy a car, bike or commercial vehicle' },
];

const TENURES = [6, 12, 18, 24, 36, 48, 60, 84, 120, 180, 240];

function PersonalLoanFields({ register, errors }) {
  return (
    <>
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">Employment Type <span className="required">*</span></label>
          <select className="form-select" {...register('employmentType', { required: 'Required' })}>
            <option value="salaried">Salaried</option>
            <option value="self_employed">Self Employed</option>
            <option value="government">Government Employee</option>
            <option value="contract">Contract / Freelance</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Employer Name <span className="required">*</span></label>
          <input className="form-input" placeholder="Company / Organisation" {...register('employerName', { required: 'Required' })} />
        </div>
      </div>
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">Monthly Income (₹) <span className="required">*</span></label>
          <input type="number" className={`form-input ${errors.monthlyIncome ? 'error' : ''}`}
            placeholder="e.g. 50000"
            {...register('monthlyIncome', { required: 'Required', min: { value: 1, message: 'Must be positive' } })} />
          {errors.monthlyIncome && <p className="form-error">⚠ {errors.monthlyIncome.message}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Existing EMIs / Month (₹)</label>
          <input type="number" className="form-input" placeholder="0 if none" {...register('existingEMIs')} />
        </div>
      </div>
    </>
  );
}

function HomeLoanFields({ register, errors }) {
  return (
    <>
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">Employment Type <span className="required">*</span></label>
          <select className="form-select" {...register('employmentType', { required: 'Required' })}>
            <option value="salaried">Salaried</option>
            <option value="self_employed">Self Employed</option>
            <option value="government">Government Employee</option>
          </select>
        </div>
        <div className="form-group">
          <label className="form-label">Monthly Income (₹) <span className="required">*</span></label>
          <input type="number" className={`form-input ${errors.monthlyIncome ? 'error' : ''}`}
            placeholder="e.g. 80000"
            {...register('monthlyIncome', { required: 'Required' })} />
          {errors.monthlyIncome && <p className="form-error">⚠ {errors.monthlyIncome.message}</p>}
        </div>
      </div>
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">Property Value (₹) <span className="required">*</span></label>
          <input type="number" className={`form-input ${errors.propertyValue ? 'error' : ''}`}
            placeholder="Market value of property"
            {...register('propertyValue', { required: 'Required' })} />
          {errors.propertyValue && <p className="form-error">⚠ {errors.propertyValue.message}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Property Location</label>
          <input className="form-input" placeholder="City / Area" {...register('propertyLocation')} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Co-Applicant Name (if any)</label>
        <input className="form-input" placeholder="Spouse / Parent name" {...register('coApplicantName')} />
      </div>
    </>
  );
}

function BusinessLoanFields({ register, errors }) {
  return (
    <>
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">Business Name <span className="required">*</span></label>
          <input className={`form-input ${errors.businessName ? 'error' : ''}`}
            placeholder="Registered business name"
            {...register('businessName', { required: 'Required' })} />
          {errors.businessName && <p className="form-error">⚠ {errors.businessName.message}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">GST Number</label>
          <input className="form-input" placeholder="22AAAAA0000A1Z5" style={{ textTransform: 'uppercase' }} {...register('gstNumber')} />
        </div>
      </div>
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">Annual Turnover (₹) <span className="required">*</span></label>
          <input type="number" className={`form-input ${errors.annualTurnover ? 'error' : ''}`}
            placeholder="Last FY turnover"
            {...register('annualTurnover', { required: 'Required' })} />
          {errors.annualTurnover && <p className="form-error">⚠ {errors.annualTurnover.message}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Monthly Income (₹) <span className="required">*</span></label>
          <input type="number" className="form-input" placeholder="Average monthly income" {...register('monthlyIncome', { required: 'Required' })} />
        </div>
      </div>
    </>
  );
}

function EducationLoanFields({ register, errors }) {
  return (
    <>
      <div className="form-grid-2">
        <div className="form-group">
          <label className="form-label">Institution Name <span className="required">*</span></label>
          <input className={`form-input ${errors.institutionName ? 'error' : ''}`}
            placeholder="College / University"
            {...register('institutionName', { required: 'Required' })} />
          {errors.institutionName && <p className="form-error">⚠ {errors.institutionName.message}</p>}
        </div>
        <div className="form-group">
          <label className="form-label">Course Name <span className="required">*</span></label>
          <input className="form-input" placeholder="e.g. B.Tech, MBA" {...register('courseName', { required: 'Required' })} />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Co-Applicant Monthly Income (₹) <span className="required">*</span></label>
        <input type="number" className="form-input" placeholder="Parent / Guardian income" {...register('monthlyIncome', { required: 'Required' })} />
      </div>
    </>
  );
}

export default function Step3LoanType() {
  const { formData, updateFormData, nextStep, prevStep } = useFormContext();

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      loanType:       formData.loanType,
      loanAmount:     formData.loanAmount,
      loanTenure:     formData.loanTenure,
      loanPurpose:    formData.loanPurpose,
      employmentType: formData.employmentType || 'salaried',
      employerName:   formData.employerName,
      monthlyIncome:  formData.monthlyIncome,
      existingEMIs:   formData.existingEMIs,
      propertyValue:  formData.propertyValue,
      propertyLocation: formData.propertyLocation,
      coApplicantName:  formData.coApplicantName,
      businessName:   formData.businessName,
      gstNumber:      formData.gstNumber,
      annualTurnover: formData.annualTurnover,
      institutionName: formData.institutionName,
      courseName:     formData.courseName,
    },
  });

  const selectedType = watch('loanType');

  const onSubmit = (data) => {
    updateFormData(data);
    nextStep();
  };

  const ConditionalFields = () => {
    switch (selectedType) {
      case 'personal': case 'vehicle': return <PersonalLoanFields register={register} errors={errors} />;
      case 'home':      return <HomeLoanFields     register={register} errors={errors} />;
      case 'business':  return <BusinessLoanFields register={register} errors={errors} />;
      case 'education': return <EducationLoanFields register={register} errors={errors} />;
      default:          return null;
    }
  };

  return (
    <div className="glass-card" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>💰 Loan Details</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Choose your loan type and provide the required details.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Loan Type Selector */}
        <div className="form-group">
          <label className="form-label">Loan Type <span className="required">*</span></label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
            {LOAN_TYPES.map((lt) => (
              <label key={lt.id} className={`radio-card ${selectedType === lt.id ? 'selected' : ''}`}
                style={{ flexDirection: 'column', gap: '8px', padding: '16px', textAlign: 'center', cursor: 'pointer' }}
              >
                <input type="radio" value={lt.id} {...register('loanType', { required: 'Please select a loan type' })} />
                <span style={{ fontSize: '28px' }}>{lt.icon}</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>{lt.label}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.4 }}>{lt.desc}</span>
              </label>
            ))}
          </div>
          {errors.loanType && <p className="form-error">⚠ {errors.loanType.message}</p>}
        </div>

        {/* Amount + Tenure */}
        <div className="form-grid-2" style={{ marginTop: '8px' }}>
          <div className="form-group">
            <label className="form-label">Loan Amount (₹) <span className="required">*</span></label>
            <input type="number" className={`form-input ${errors.loanAmount ? 'error' : ''}`}
              placeholder="e.g. 500000"
              {...register('loanAmount', {
                required: 'Loan amount is required',
                min: { value: 10000, message: 'Minimum loan amount is ₹10,000' },
              })}
            />
            {errors.loanAmount && <p className="form-error">⚠ {errors.loanAmount.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Tenure (months) <span className="required">*</span></label>
            <select className="form-select" {...register('loanTenure', { required: 'Please select tenure' })}>
              <option value="">Select tenure</option>
              {TENURES.map((t) => (
                <option key={t} value={t}>{t} months {t >= 12 ? `(${t/12} yr${t/12>1?'s':''})` : ''}</option>
              ))}
            </select>
            {errors.loanTenure && <p className="form-error">⚠ {errors.loanTenure.message}</p>}
          </div>
        </div>

        {/* Purpose */}
        <div className="form-group">
          <label className="form-label">Loan Purpose</label>
          <input className="form-input" placeholder="Brief purpose of the loan"
            {...register('loanPurpose')} />
        </div>

        {/* Conditional Fields */}
        {selectedType && (
          <div style={{ marginTop: '8px', padding: '20px', background: 'rgba(59,130,246,0.04)', borderRadius: '12px', border: '1px solid rgba(59,130,246,0.1)' }}>
            <h3 style={{ fontSize: '13px', fontWeight: 600, color: '#60a5fa', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              {LOAN_TYPES.find(l => l.id === selectedType)?.label} — Additional Details
            </h3>
            <ConditionalFields />
          </div>
        )}

        <FormNavigation onNext={handleSubmit(onSubmit)} onPrev={prevStep} />
      </form>
    </div>
  );
}
