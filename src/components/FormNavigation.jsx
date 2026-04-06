export default function FormNavigation({
  onNext,
  onPrev,
  onSubmit,
  isFirst = false,
  isLast  = false,
  loading = false,
  nextLabel = 'Continue',
  submitLabel = 'Submit Application',
}) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: '32px',
      paddingTop: '24px',
      borderTop: '1px solid var(--border-subtle)',
    }}>
      {/* ── Back ─────────────────────────────────────────────────── */}
      {!isFirst ? (
        <button className="btn-secondary" onClick={onPrev} disabled={loading} id="btn-prev">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
          Back
        </button>
      ) : (
        <div />
      )}

      {/* ── Next / Submit ─────────────────────────────────────────── */}
      {isLast ? (
        <button
          id="btn-submit"
          className="btn-primary"
          onClick={onSubmit}
          disabled={loading}
          style={{ minWidth: '180px', justifyContent: 'center' }}
        >
          {loading ? (
            <>
              <span className="spinner" style={{ width: 18, height: 18 }} />
              Submitting…
            </>
          ) : (
            <>
              {submitLabel}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </>
          )}
        </button>
      ) : (
        <button
          id="btn-next"
          className="btn-primary"
          onClick={onNext}
          disabled={loading}
          style={{ minWidth: '140px', justifyContent: 'center' }}
        >
          {loading ? (
            <>
              <span className="spinner" style={{ width: 18, height: 18 }} />
              Verifying…
            </>
          ) : (
            <>
              {nextLabel}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </>
          )}
        </button>
      )}
    </div>
  );
}
