import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { useFormContext } from '../context/FormContext';
import { validatePAN, validateAadhaar, validateEmail, validatePhone } from '../utils/validation';
import { verifyPAN, verifyAadhaar } from '../services/fakeApi';
import FormNavigation from '../components/FormNavigation';

export default function Step1Personal() {
  const { formData, updateFormData, nextStep } = useFormContext();
  const [panStatus,     setPanStatus]     = useState(null); // null | 'checking' | 'valid' | 'invalid'
  const [aadhaarStatus, setAadhaarStatus] = useState(null);

  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    defaultValues: {
      fullName: formData.fullName,
      dob:      formData.dob,
      gender:   formData.gender,
      email:    formData.email,
      phone:    formData.phone,
      pan:      formData.pan,
      aadhaar:  formData.aadhaar,
    },
  });

  const panValue     = watch('pan');
  const aadhaarValue = watch('aadhaar');

  const handleVerifyPAN = async () => {
    if (!validatePAN(panValue)) { setPanStatus('invalid'); return; }
    setPanStatus('checking');
    const result = await verifyPAN(panValue);
    setPanStatus(result.success ? 'valid' : 'invalid');
  };

  const handleVerifyAadhaar = async () => {
    if (!validateAadhaar(aadhaarValue)) { setAadhaarStatus('invalid'); return; }
    setAadhaarStatus('checking');
    const result = await verifyAadhaar(aadhaarValue);
    setAadhaarStatus(result.success ? 'valid' : 'invalid');
  };

  const onSubmit = (data) => {
    updateFormData({ ...data, pan: data.pan?.toUpperCase(), aadhaar: data.aadhaar?.replace(/\s/g, '') });
    nextStep();
  };

  const StatusBadge = ({ status }) => {
    if (!status) return null;
    if (status === 'checking') return (
      <span className="validation-badge" style={{ background: 'rgba(245,158,11,0.1)', color: '#fbbf24', border: '1px solid rgba(245,158,11,0.3)' }}>
        <span className="spinner" style={{ width: 10, height: 10, borderWidth: 1.5 }}/> Verifying…
      </span>
    );
    if (status === 'valid')   return <span className="validation-badge valid">✓ Verified</span>;
    if (status === 'invalid') return <span className="validation-badge invalid">✗ Invalid</span>;
  };

  return (
    <div className="glass-card" style={{ padding: '32px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
          👤 Personal Details
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Tell us about yourself — all fields are required.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Name */}
        <div className="form-group">
          <label className="form-label" htmlFor="fullName">Full Name <span className="required">*</span></label>
          <input id="fullName" className={`form-input ${errors.fullName ? 'error' : ''}`}
            placeholder="As per government ID"
            {...register('fullName', {
              required: 'Full name is required',
              minLength: { value: 3, message: 'Name must be at least 3 characters' },
            })}
          />
          {errors.fullName && <p className="form-error">⚠ {errors.fullName.message}</p>}
        </div>

        {/* DOB + Gender */}
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="dob">Date of Birth <span className="required">*</span></label>
            <input id="dob" type="date" className={`form-input ${errors.dob ? 'error' : ''}`}
              max={new Date().toISOString().split('T')[0]}
              {...register('dob', { required: 'Date of birth is required' })}
            />
            {errors.dob && <p className="form-error">⚠ {errors.dob.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="gender">Gender <span className="required">*</span></label>
            <select id="gender" className={`form-select ${errors.gender ? 'error' : ''}`}
              {...register('gender', { required: 'Please select gender' })}
            >
              <option value="">Select gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer_not">Prefer not to say</option>
            </select>
            {errors.gender && <p className="form-error">⚠ {errors.gender.message}</p>}
          </div>
        </div>

        {/* Email + Phone */}
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address <span className="required">*</span></label>
            <input id="email" type="email" className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="you@example.com"
              {...register('email', {
                required: 'Email is required',
                validate: (v) => validateEmail(v) || 'Enter a valid email address',
              })}
            />
            {errors.email && <p className="form-error">⚠ {errors.email.message}</p>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="phone">Mobile Number <span className="required">*</span></label>
            <input id="phone" type="tel" className={`form-input ${errors.phone ? 'error' : ''}`}
              placeholder="10-digit mobile number"
              maxLength={10}
              {...register('phone', {
                required: 'Mobile number is required',
                validate: (v) => validatePhone(v) || 'Enter a valid 10-digit Indian mobile number',
              })}
            />
            {errors.phone && <p className="form-error">⚠ {errors.phone.message}</p>}
          </div>
        </div>

        {/* PAN */}
        <div className="form-group">
          <label className="form-label" htmlFor="pan">
            PAN Number <span className="required">*</span>
            <span style={{ marginLeft: 8 }}><StatusBadge status={panStatus} /></span>
          </label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input id="pan" className={`form-input ${errors.pan ? 'error' : ''} ${panStatus === 'valid' ? 'input-valid' : ''} ${panStatus === 'invalid' ? 'input-invalid' : ''}`}
              placeholder="ABCDE1234F"
              maxLength={10}
              style={{ textTransform: 'uppercase', flex: 1 }}
              {...register('pan', {
                required: 'PAN number is required',
                validate: (v) => validatePAN(v) || 'Invalid PAN format (e.g. ABCDE1234F)',
              })}
            />
            <button type="button" className="btn-secondary" onClick={handleVerifyPAN}
              disabled={panStatus === 'checking'} style={{ whiteSpace: 'nowrap', padding: '10px 16px' }}
            >
              {panStatus === 'checking' ? <span className="spinner" style={{ width:16, height:16, borderWidth:1.5 }}/> : 'Verify'}
            </button>
          </div>
          {errors.pan && <p className="form-error">⚠ {errors.pan.message}</p>}
        </div>

        {/* Aadhaar */}
        <div className="form-group">
          <label className="form-label" htmlFor="aadhaar">
            Aadhaar Number <span className="required">*</span>
            <span style={{ marginLeft: 8 }}><StatusBadge status={aadhaarStatus} /></span>
          </label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input id="aadhaar" type="tel" className={`form-input ${errors.aadhaar ? 'error' : ''} ${aadhaarStatus === 'valid' ? 'input-valid' : ''} ${aadhaarStatus === 'invalid' ? 'input-invalid' : ''}`}
              placeholder="12-digit Aadhaar number"
              maxLength={12}
              style={{ flex: 1 }}
              {...register('aadhaar', {
                required: 'Aadhaar number is required',
                validate: (v) => validateAadhaar(v) || 'Aadhaar must be exactly 12 digits',
              })}
            />
            <button type="button" className="btn-secondary" onClick={handleVerifyAadhaar}
              disabled={aadhaarStatus === 'checking'} style={{ whiteSpace: 'nowrap', padding: '10px 16px' }}
            >
              {aadhaarStatus === 'checking' ? <span className="spinner" style={{ width:16, height:16, borderWidth:1.5 }}/> : 'Verify'}
            </button>
          </div>
          {errors.aadhaar && <p className="form-error">⚠ {errors.aadhaar.message}</p>}
        </div>

        <FormNavigation onNext={handleSubmit(onSubmit)} isFirst={true} />
      </form>
    </div>
  );
}
