import { useForm } from 'react-hook-form';
import { useState, useEffect } from 'react';
import { useFormContext } from '../context/FormContext';
import { validatePIN, lookupPIN } from '../utils/validation';
import FormNavigation from '../components/FormNavigation';

function AddressBlock({ prefix, register, errors, watch, setValue, label }) {
  const pin = watch(`${prefix}PIN`);

  useEffect(() => {
    if (validatePIN(pin)) {
      const data = lookupPIN(pin);
      if (data) {
        setValue(`${prefix}City`,  data.city);
        setValue(`${prefix}State`, data.state);
      }
    }
  }, [pin, prefix, setValue]);

  return (
    <div>
      <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        {label}
      </h3>

      <div className="form-group">
        <label className="form-label">Street / House Address <span className="required">*</span></label>
        <textarea
          className={`form-input ${errors[`${prefix}Address`] ? 'error' : ''}`}
          placeholder="House No., Street Name, Area"
          rows={3}
          style={{ resize: 'vertical', minHeight: '80px' }}
          {...register(`${prefix}Address`, { required: 'Address is required', minLength: { value: 10, message: 'Please enter complete address' } })}
        />
        {errors[`${prefix}Address`] && <p className="form-error">⚠ {errors[`${prefix}Address`].message}</p>}
      </div>

      <div className="form-grid-3">
        <div className="form-group">
          <label className="form-label">PIN Code <span className="required">*</span></label>
          <input className={`form-input ${errors[`${prefix}PIN`] ? 'error' : ''}`}
            placeholder="6-digit PIN"
            maxLength={6}
            {...register(`${prefix}PIN`, {
              required: 'PIN code is required',
              validate: (v) => validatePIN(v) || 'Enter a valid 6-digit PIN code',
            })}
          />
          {errors[`${prefix}PIN`] && <p className="form-error">⚠ {errors[`${prefix}PIN`].message}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">City <span className="required">*</span></label>
          <input className={`form-input ${errors[`${prefix}City`] ? 'error' : ''}`}
            placeholder="Auto-filled or enter manually"
            {...register(`${prefix}City`, { required: 'City is required' })}
          />
          {errors[`${prefix}City`] && <p className="form-error">⚠ {errors[`${prefix}City`].message}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">State <span className="required">*</span></label>
          <select className={`form-select ${errors[`${prefix}State`] ? 'error' : ''}`}
            {...register(`${prefix}State`, { required: 'State is required' })}
          >
            <option value="">Select state</option>
            {['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Delhi','Jammu & Kashmir','Ladakh','Puducherry','Chandigarh'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors[`${prefix}State`] && <p className="form-error">⚠ {errors[`${prefix}State`].message}</p>}
        </div>
      </div>
    </div>
  );
}

export default function Step2Address() {
  const { formData, updateFormData, nextStep, prevStep } = useFormContext();
  const [sameAsCurrent, setSameAsCurrent] = useState(formData.sameAsCurrent || false);

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    defaultValues: {
      currentAddress: formData.currentAddress,
      currentPIN:     formData.currentPIN,
      currentCity:    formData.currentCity,
      currentState:   formData.currentState,
      permanentAddress: formData.permanentAddress,
      permanentPIN:   formData.permanentPIN,
      permanentCity:  formData.permanentCity,
      permanentState: formData.permanentState,
    },
  });

  const watchCurrent = watch(['currentAddress', 'currentPIN', 'currentCity', 'currentState']);

  // Copy current → permanent when toggle is on
  useEffect(() => {
    if (sameAsCurrent) {
      const [addr, pin, city, state] = watchCurrent;
      setValue('permanentAddress', addr || '');
      setValue('permanentPIN',     pin  || '');
      setValue('permanentCity',    city || '');
      setValue('permanentState',   state || '');
    }
  }, [sameAsCurrent, ...watchCurrent]);

  const onSubmit = (data) => {
    updateFormData({ ...data, sameAsCurrent });
    nextStep();
  };

  return (
    <div className="glass-card" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
          📍 Address Details
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Provide your current and permanent address details.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <AddressBlock
          prefix="current"
          label="Current Address"
          register={register}
          errors={errors}
          watch={watch}
          setValue={setValue}
        />

        <div className="divider" />

        {/* Same-as-current toggle */}
        <label style={{
          display: 'flex', alignItems: 'center', gap: '12px',
          cursor: 'pointer', marginBottom: '24px', userSelect: 'none',
        }}>
          <div
            onClick={() => setSameAsCurrent(!sameAsCurrent)}
            style={{
              width: 44, height: 24, borderRadius: 12, position: 'relative', cursor: 'pointer',
              background: sameAsCurrent ? 'var(--accent-blue)' : 'rgba(255,255,255,0.1)',
              border: '1px solid var(--border-subtle)',
              transition: 'var(--transition)',
            }}
          >
            <div style={{
              position: 'absolute', width: 18, height: 18, borderRadius: '50%',
              background: 'white', top: 2,
              left: sameAsCurrent ? 22 : 2,
              transition: 'left 0.2s ease',
              boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
            }} />
          </div>
          <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>
            Permanent address same as current address
          </span>
        </label>

        {!sameAsCurrent && (
          <AddressBlock
            prefix="permanent"
            label="Permanent Address"
            register={register}
            errors={errors}
            watch={watch}
            setValue={setValue}
          />
        )}

        <FormNavigation
          onNext={handleSubmit(onSubmit)}
          onPrev={prevStep}
        />
      </form>
    </div>
  );
}
