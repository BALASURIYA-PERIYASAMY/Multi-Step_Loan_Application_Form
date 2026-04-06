// ─── Fake API Service ─────────────────────────────────────────────────────────
// Simulates network delays and async behaviour.

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Fake PAN verification — checks pattern then simulates server call */
export const verifyPAN = async (pan) => {
  await delay(800);
  const valid = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(pan?.toUpperCase());
  if (!valid) return { success: false, message: 'Invalid PAN format' };
  return {
    success: true,
    data: {
      name: 'As per IT records',
      status: 'Active',
      linkedAccounts: Math.floor(Math.random() * 3) + 1,
    },
  };
};

/** Fake Aadhaar verification */
export const verifyAadhaar = async (aadhaar) => {
  await delay(1000);
  const valid = /^\d{12}$/.test(aadhaar?.replace(/\s/g, ''));
  if (!valid) return { success: false, message: 'Invalid Aadhaar format' };
  return { success: true, data: { status: 'Verified', linked: true } };
};

/** Generate a unique Application ID */
const generateAppId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  return 'LN' + Array.from({ length: 8 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

/** Submit full application — saves to localStorage + returns response */
export const submitApplication = async (formData) => {
  await delay(2000);

  const application = {
    id: generateAppId(),
    submittedAt: new Date().toISOString(),
    status: 'Under Review',
    formData,
  };

  // Persist to localStorage
  const existing = JSON.parse(localStorage.getItem('loanApplications') || '[]');
  existing.unshift(application);
  localStorage.setItem('loanApplications', JSON.stringify(existing));

  // Clear in-progress form
  localStorage.removeItem('loanFormData');
  localStorage.removeItem('loanFormStep');

  return { success: true, applicationId: application.id, application };
};

/** Load all saved applications */
export const getApplications = () => {
  return JSON.parse(localStorage.getItem('loanApplications') || '[]');
};
