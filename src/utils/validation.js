// ─── PAN Validation ──────────────────────────────────────────────────────────
export const validatePAN = (pan) => {
  const pattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
  return pattern.test(pan?.toUpperCase());
};

// ─── Aadhaar Validation ───────────────────────────────────────────────────────
export const validateAadhaar = (no) => {
  const pattern = /^\d{12}$/;
  return pattern.test(no?.replace(/\s/g, ''));
};

// ─── Email Validation ─────────────────────────────────────────────────────────
export const validateEmail = (email) => {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
};

// ─── Phone Validation (India) ─────────────────────────────────────────────────
export const validatePhone = (phone) => {
  const pattern = /^[6-9]\d{9}$/;
  return pattern.test(phone?.replace(/\s/g, ''));
};

// ─── IFSC Validation ──────────────────────────────────────────────────────────
export const validateIFSC = (ifsc) => {
  const pattern = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  return pattern.test(ifsc?.toUpperCase());
};

// ─── GST Validation ───────────────────────────────────────────────────────────
export const validateGST = (gst) => {
  const pattern = /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
  return pattern.test(gst?.toUpperCase());
};

// ─── PIN Code Validation ──────────────────────────────────────────────────────
export const validatePIN = (pin) => /^\d{6}$/.test(pin);

// ─── Age from DOB ─────────────────────────────────────────────────────────────
export const getAge = (dob) => {
  if (!dob) return 0;
  const today = new Date();
  const birth = new Date(dob);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
};

// ─── Indian PIN → State/City lookup (sample) ─────────────────────────────────
export const PIN_LOOKUP = {
  '110001': { city: 'New Delhi', state: 'Delhi' },
  '110002': { city: 'New Delhi', state: 'Delhi' },
  '400001': { city: 'Mumbai', state: 'Maharashtra' },
  '400002': { city: 'Mumbai', state: 'Maharashtra' },
  '560001': { city: 'Bengaluru', state: 'Karnataka' },
  '600001': { city: 'Chennai', state: 'Tamil Nadu' },
  '700001': { city: 'Kolkata', state: 'West Bengal' },
  '500001': { city: 'Hyderabad', state: 'Telangana' },
  '380001': { city: 'Ahmedabad', state: 'Gujarat' },
  '302001': { city: 'Jaipur', state: 'Rajasthan' },
  '226001': { city: 'Lucknow', state: 'Uttar Pradesh' },
  '800001': { city: 'Patna', state: 'Bihar' },
  '462001': { city: 'Bhopal', state: 'Madhya Pradesh' },
  '411001': { city: 'Pune', state: 'Maharashtra' },
  '641001': { city: 'Coimbatore', state: 'Tamil Nadu' },
  '530001': { city: 'Visakhapatnam', state: 'Andhra Pradesh' },
  '682001': { city: 'Kochi', state: 'Kerala' },
  '248001': { city: 'Dehradun', state: 'Uttarakhand' },
  '361001': { city: 'Jamnagar', state: 'Gujarat' },
  '831001': { city: 'Jamshedpur', state: 'Jharkhand' },
};

export const lookupPIN = (pin) => PIN_LOOKUP[pin] || null;
