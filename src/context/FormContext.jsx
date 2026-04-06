import { createContext, useContext, useState, useEffect, useCallback } from 'react';

export const FormContext = createContext();

export const useFormContext = () => {
  const ctx = useContext(FormContext);
  if (!ctx) throw new Error('useFormContext must be used within FormProvider');
  return ctx;
};

const STORAGE_KEY = 'loanFormData';
const STEP_KEY    = 'loanFormStep';

const initialData = {
  // Step 1 — Personal
  fullName: '', dob: '', gender: '', email: '', phone: '', pan: '', aadhaar: '',
  // Step 2 — Address
  currentAddress: '', currentCity: '', currentState: '', currentPIN: '',
  sameAsCurrent: false,
  permanentAddress: '', permanentCity: '', permanentState: '', permanentPIN: '',
  // Step 3 — Loan Type
  loanType: '', loanAmount: '', loanTenure: '', loanPurpose: '',
  // Business fields
  businessName: '', gstNumber: '', annualTurnover: '',
  // Home loan fields
  propertyValue: '', propertyLocation: '', coApplicantName: '',
  // Personal/vehicle fields
  employerName: '', employmentType: 'salaried', monthlyIncome: '', existingEMIs: '',
  // Education loan
  institutionName: '', courseName: '', courseStartYear: '',
  // Step 4 — Financial
  creditScore: '', bankName: '', accountNumber: '', ifscCode: '',
  // Step 5 — Documents (file objects not persisted, only metadata)
  panCardFile: null, aadhaarFile: null, incomeProofFile: null,
  panCardFileName: '', aadhaarFileName: '', incomeProofFileName: '',
  // Step 6 — Signature
  signatureData: '',
  // Step 7 — Eligibility result
  eligibilityResult: null,
};

export const FormProvider = ({ children }) => {
  const [formData, setFormDataState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...initialData, ...JSON.parse(saved) } : initialData;
    } catch {
      return initialData;
    }
  });

  const [currentStep, setCurrentStep] = useState(() => {
    try {
      const saved = localStorage.getItem(STEP_KEY);
      return saved ? Number(saved) : 1;
    } catch {
      return 1;
    }
  });

  const [saveIndicator, setSaveIndicator] = useState(false);

  // ── Auto-save to localStorage ─────────────────────────────────────────────
  useEffect(() => {
    try {
      // Strip non-serialisable File objects before saving
      const { panCardFile, aadhaarFile, incomeProofFile, ...serialisable } = formData;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serialisable));
      localStorage.setItem(STEP_KEY, String(currentStep));
      setSaveIndicator(true);
      const t = setTimeout(() => setSaveIndicator(false), 2000);
      return () => clearTimeout(t);
    } catch { /* quota exceeded or private mode */ }
  }, [formData, currentStep]);

  // ── Helpers ────────────────────────────────────────────────────────────────
  const updateFormData = useCallback((values) => {
    setFormDataState((prev) => ({ ...prev, ...values }));
  }, []);

  const resetForm = useCallback(() => {
    setFormDataState(initialData);
    setCurrentStep(1);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STEP_KEY);
  }, []);

  const goToStep = useCallback((step) => setCurrentStep(step), []);
  const nextStep  = useCallback(() => setCurrentStep((s) => Math.min(s + 1, 8)), []);
  const prevStep  = useCallback(() => setCurrentStep((s) => Math.max(s - 1, 1)), []);

  return (
    <FormContext.Provider value={{
      formData,
      updateFormData,
      resetForm,
      currentStep,
      goToStep,
      nextStep,
      prevStep,
      saveIndicator,
    }}>
      {children}
    </FormContext.Provider>
  );
};
