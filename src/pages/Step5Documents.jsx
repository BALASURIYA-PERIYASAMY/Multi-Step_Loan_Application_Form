import { useState, useRef } from 'react';
import { useFormContext } from '../context/FormContext';
import FormNavigation from '../components/FormNavigation';

const MAX_SIZE_MB = 5;

function UploadSlot({ id, label, icon, hint, fileName, onFile }) {
  const [drag, setDrag] = useState(false);
  const [preview, setPreview] = useState(null);
  const [error, setError]     = useState('');
  const inputRef = useRef();

  const handleFile = (file) => {
    setError('');
    if (!file) return;
    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError(`File too large. Max ${MAX_SIZE_MB} MB allowed.`);
      return;
    }
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      setError('Only JPG, PNG, WebP, or PDF files are allowed.');
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(file.type.startsWith('image/') ? url : null);
    onFile(file, file.name);
  };

  const isDone = !!fileName;

  return (
    <div style={{ marginBottom: '20px' }}>
      <label className="form-label" style={{ marginBottom: '8px', display: 'block' }}>
        {icon} {label}
      </label>

      <div
        className={`upload-area ${drag ? 'drag-over' : ''} ${isDone ? 'input-valid' : ''}`}
        style={{ position: 'relative', minHeight: '120px' }}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); handleFile(e.dataTransfer.files[0]); }}
        onClick={() => inputRef.current?.click()}
      >
        <input
          id={id}
          ref={inputRef}
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.pdf"
          style={{ display: 'none' }}
          onChange={(e) => handleFile(e.target.files[0])}
        />

        {isDone ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            {preview ? (
              <img src={preview} alt="preview" style={{ maxHeight: '100px', maxWidth: '180px', borderRadius: '8px', objectFit: 'cover' }} />
            ) : (
              <div style={{ fontSize: '32px' }}>📄</div>
            )}
            <div style={{ fontSize: '13px', color: 'var(--accent-green)', fontWeight: 500 }}>✓ {fileName}</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Click to replace</div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '32px' }}>⬆️</div>
            <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-secondary)' }}>
              Drop file here or <span style={{ color: 'var(--accent-blue)' }}>browse</span>
            </div>
            <div style={{ fontSize: '12px' }}>{hint}</div>
            <div style={{ fontSize: '11px' }}>JPG, PNG, PDF · Max {MAX_SIZE_MB} MB</div>
          </div>
        )}
      </div>

      {error && <p className="form-error">⚠ {error}</p>}
    </div>
  );
}

export default function Step5Documents() {
  const { formData, updateFormData, nextStep, prevStep } = useFormContext();
  const [valid, setValid] = useState(false);
  const [attemptedNext, setAttemptedNext] = useState(false);

  const allUploaded = formData.panCardFileName && formData.aadhaarFileName && formData.incomeProofFileName;

  const handleNext = () => {
    setAttemptedNext(true);
    if (!allUploaded) return;
    nextStep();
  };

  return (
    <div className="glass-card" style={{ padding: '32px' }}>
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>📂 Document Upload</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Upload clear, readable scans or photos of the required documents.
        </p>

        {/* Info Banner */}
        <div style={{
          marginTop: '16px', padding: '12px 16px', borderRadius: '10px',
          background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
          display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: '#93c5fd',
        }}>
          🔒 Documents are encrypted and stored securely. We never share your data.
        </div>
      </div>

      <UploadSlot
        id="panCard"
        label="PAN Card"
        icon="🪪"
        hint="Clear photo / scan of your PAN card"
        fileName={formData.panCardFileName}
        onFile={(file, name) => updateFormData({ panCardFile: file, panCardFileName: name })}
      />

      <UploadSlot
        id="aadhaarCard"
        label="Aadhaar Card"
        icon="🆔"
        hint="Both front and back sides (combine into one file if needed)"
        fileName={formData.aadhaarFileName}
        onFile={(file, name) => updateFormData({ aadhaarFile: file, aadhaarFileName: name })}
      />

      <UploadSlot
        id="incomeProof"
        label={formData.loanType === 'business' ? 'Bank Statement / ITR' : 'Salary Slip / Bank Statement'}
        icon="💼"
        hint="Last 3 months salary slips or 6 months bank statement"
        fileName={formData.incomeProofFileName}
        onFile={(file, name) => updateFormData({ incomeProofFile: file, incomeProofFileName: name })}
      />

      {attemptedNext && !allUploaded && (
        <div style={{
          padding: '12px 16px', borderRadius: '10px',
          background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
          color: '#f87171', fontSize: '13px', marginTop: '8px',
        }}>
          ⚠ Please upload all three required documents before proceeding.
        </div>
      )}

      <FormNavigation onNext={handleNext} onPrev={prevStep} />
    </div>
  );
}
