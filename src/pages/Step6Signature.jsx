import { useRef, useState, useEffect, useCallback } from 'react';
import { useFormContext } from '../context/FormContext';
import FormNavigation from '../components/FormNavigation';

export default function Step6Signature() {
  const { formData, updateFormData, nextStep, prevStep } = useFormContext();
  const canvasRef    = useRef(null);
  const wrapperRef   = useRef(null);
  const isDrawing    = useRef(false);
  const hasSig       = useRef(false);

  const [isEmpty,      setIsEmpty]      = useState(!formData.signatureData);
  const [attemptedNext, setAttemptedNext] = useState(false);
  const [agreed,       setAgreed]       = useState(false);

  // ── Setup canvas ──────────────────────────────────────────────────────────
  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = wrapper.getBoundingClientRect();
    const w = Math.floor(rect.width) || 600;
    const h = 200;

    canvas.width  = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width  = w + 'px';
    canvas.style.height = h + 'px';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.strokeStyle = '#60a5fa';
    ctx.lineWidth   = 2.5;
    ctx.lineCap     = 'round';
    ctx.lineJoin    = 'round';

    // Restore saved signature
    if (formData.signatureData) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, w, h);
        hasSig.current  = true;
        setIsEmpty(false);
      };
      img.src = formData.signatureData;
    }
  }, [formData.signatureData]);

  useEffect(() => {
    setupCanvas();
    const ro = new ResizeObserver(setupCanvas);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    return () => ro.disconnect();
  }, [setupCanvas]);

  // ── Coordinate helpers ────────────────────────────────────────────────────
  const getPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    if (e.touches) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  // ── Drawing handlers ──────────────────────────────────────────────────────
  const startDraw = (e) => {
    e.preventDefault();
    isDrawing.current = true;
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e) => {
    e.preventDefault();
    if (!isDrawing.current) return;
    const ctx = canvasRef.current.getContext('2d');
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = (e) => {
    e.preventDefault();
    if (!isDrawing.current) return;
    isDrawing.current = false;
    hasSig.current = true;
    setIsEmpty(false);

    // Save to context
    const dataUrl = canvasRef.current.toDataURL('image/png');
    updateFormData({ signatureData: dataUrl });
  };

  // ── Clear ─────────────────────────────────────────────────────────────────
  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx    = canvas.getContext('2d');
    const dpr    = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    hasSig.current = false;
    setIsEmpty(true);
    updateFormData({ signatureData: '' });
  };

  const handleNext = () => {
    setAttemptedNext(true);
    if (isEmpty || !agreed) return;
    nextStep();
  };

  const borderColor = attemptedNext && isEmpty
    ? 'var(--accent-red)'
    : 'rgba(99,179,237,0.4)';

  return (
    <div className="glass-card" style={{ padding: '32px' }}>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>✍️ E-Signature</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
          Draw your signature below using your mouse or finger.
        </p>
      </div>

      {/* Canvas area */}
      <div style={{ marginBottom: '20px' }}>
        <div
          ref={wrapperRef}
          style={{
            position: 'relative',
            borderRadius: '12px',
            border: `2px solid ${borderColor}`,
            background: 'rgba(255,255,255,0.025)',
            overflow: 'hidden',
            transition: 'border-color 0.2s',
            width: '100%',
            touchAction: 'none',
          }}
        >
          {/* Placeholder */}
          {isEmpty && (
            <div style={{
              position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              gap: '8px', color: 'var(--text-muted)',
            }}>
              <span style={{ fontSize: '28px' }}>✏️</span>
              <span style={{ fontSize: '14px' }}>Draw your signature here</span>
              <span style={{ fontSize: '12px', opacity: 0.6 }}>Click &amp; drag or use touch</span>
            </div>
          )}

          {/* Canvas — no inline width/height, sized by JS */}
          <canvas
            ref={canvasRef}
            style={{ display: 'block', cursor: 'crosshair', touchAction: 'none' }}
            onMouseDown={startDraw}
            onMouseMove={draw}
            onMouseUp={endDraw}
            onMouseLeave={endDraw}
            onTouchStart={startDraw}
            onTouchMove={draw}
            onTouchEnd={endDraw}
          />
        </div>

        {/* Feedback */}
        {!isEmpty && formData.signatureData && (
          <div style={{ marginTop: '8px', fontSize: '12px', color: 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '5px' }}>
            ✓ Signature captured
          </div>
        )}
        {attemptedNext && isEmpty && (
          <p className="form-error" style={{ marginTop: '8px' }}>
            ⚠ Please draw your signature before proceeding.
          </p>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
        <button type="button" className="btn-secondary" onClick={handleClear} style={{ fontSize: '13px', padding: '9px 18px' }}>
          🗑️ Clear &amp; Redo
        </button>

        {!isEmpty && formData.signatureData && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
            Preview:
            <img
              src={formData.signatureData}
              alt="Signature preview"
              style={{
                height: '36px', maxWidth: '160px',
                borderRadius: '6px',
                border: '1px solid var(--border-subtle)',
                padding: '3px 8px',
                background: 'rgba(255,255,255,0.06)',
                objectFit: 'contain',
              }}
            />
          </div>
        )}
      </div>

      {/* Declaration */}
      <div style={{
        padding: '16px', borderRadius: '10px', marginBottom: '8px',
        background: 'rgba(139,92,246,0.06)',
        border: `1px solid ${attemptedNext && !agreed ? 'rgba(239,68,68,0.4)' : 'rgba(139,92,246,0.2)'}`,
        transition: 'border-color 0.2s',
      }}>
        <label style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer' }}>
          <input
            type="checkbox"
            id="declaration"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            style={{ width: '16px', height: '16px', marginTop: '3px', accentColor: 'var(--accent-violet)', cursor: 'pointer', flexShrink: 0 }}
          />
          <span style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
            I hereby declare that all information provided in this application is true and correct to the best of my knowledge.
            I consent to the processing of my personal data for loan evaluation purposes and agree to the{' '}
            <span style={{ color: '#a78bfa' }}>Terms &amp; Conditions</span> and{' '}
            <span style={{ color: '#a78bfa' }}>Privacy Policy</span>.
          </span>
        </label>
        {attemptedNext && !agreed && (
          <p className="form-error" style={{ marginTop: '8px', marginLeft: '28px' }}>
            ⚠ You must accept the declaration to proceed.
          </p>
        )}
      </div>

      <FormNavigation onNext={handleNext} onPrev={prevStep} />
    </div>
  );
}
