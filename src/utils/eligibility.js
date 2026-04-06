import { getAge } from './validation';

// ─── Score Weights ───────────────────────────────────────────────────────────
const WEIGHTS = {
  salary:      0.30,
  creditScore: 0.25,
  age:         0.15,
  employment:  0.15,
  loanRatio:   0.15,
};

const EMPLOYMENT_SCORES = {
  salaried:     100,
  self_employed: 80,
  business:      75,
  government:   110,
  contract:      60,
  freelance:     55,
};

// ─── Interest Rates by Loan Type ─────────────────────────────────────────────
const BASE_RATES = {
  personal: 12.5,
  home:      8.5,
  business: 14.0,
  education: 9.5,
  vehicle:  10.0,
};

/**
 * checkEligibility
 * @param {object} data — merged form data from all steps
 * @returns {{ status, score, maxAmount, interestRate, emi, reasons, breakdown }}
 */
export const checkEligibility = (data) => {
  const reasons = [];
  const breakdown = {};

  // ── Salary Score ──────────────────────────────────────────────────────────
  const salary = Number(data.monthlyIncome || data.salary || 0);
  let salaryScore = 0;
  if (salary >= 100000)     salaryScore = 100;
  else if (salary >= 60000) salaryScore = 90;
  else if (salary >= 40000) salaryScore = 75;
  else if (salary >= 25000) salaryScore = 55;
  else if (salary >= 15000) salaryScore = 35;
  else { salaryScore = 10; reasons.push('Income below minimum threshold (₹15,000/month)'); }
  breakdown.salary = salaryScore;

  // ── Credit Score ──────────────────────────────────────────────────────────
  const credit = Number(data.creditScore || 0);
  let creditScore = 0;
  if (credit >= 800)      creditScore = 100;
  else if (credit >= 750) creditScore = 88;
  else if (credit >= 700) creditScore = 72;
  else if (credit >= 650) creditScore = 52;
  else if (credit >= 600) creditScore = 30;
  else { creditScore = 10; reasons.push('Credit score below 600 — high risk'); }
  breakdown.creditScore = creditScore;

  // ── Age Score ─────────────────────────────────────────────────────────────
  const age = getAge(data.dob);
  let ageScore = 0;
  if (age >= 25 && age <= 45)      ageScore = 100;
  else if (age >= 21 && age <= 55) ageScore = 80;
  else if (age >= 18 && age <= 60) ageScore = 60;
  else { ageScore = 0; reasons.push('Age outside eligible range (18–60 years)'); }
  breakdown.age = ageScore;

  // ── Employment Score ──────────────────────────────────────────────────────
  const empType = data.employmentType?.toLowerCase?.() || 'salaried';
  const employmentScore = Math.min(EMPLOYMENT_SCORES[empType] || 60, 100);
  breakdown.employment = employmentScore;

  // ── Loan-to-Income Ratio ──────────────────────────────────────────────────
  const loanAmount = Number(data.loanAmount || 0);
  const annualIncome = salary * 12;
  const ratio = annualIncome > 0 ? loanAmount / annualIncome : 10;
  let ratioScore = 0;
  if (ratio <= 2)       ratioScore = 100;
  else if (ratio <= 4)  ratioScore = 75;
  else if (ratio <= 6)  ratioScore = 50;
  else if (ratio <= 10) ratioScore = 25;
  else { ratioScore = 0; reasons.push('Requested loan amount too high relative to income'); }
  breakdown.loanRatio = ratioScore;

  // ── Final Weighted Score ──────────────────────────────────────────────────
  const totalScore = Math.round(
    breakdown.salary      * WEIGHTS.salary +
    breakdown.creditScore * WEIGHTS.creditScore +
    breakdown.age         * WEIGHTS.age +
    breakdown.employment  * WEIGHTS.employment +
    breakdown.loanRatio   * WEIGHTS.loanRatio
  );

  // ── Status ────────────────────────────────────────────────────────────────
  let status = 'Rejected';
  if      (totalScore >= 70) status = 'Approved';
  else if (totalScore >= 50) status = 'Conditional';
  else                       reasons.push('Overall eligibility score too low');

  // ── Max Eligible Amount ───────────────────────────────────────────────────
  const multiplier =
    totalScore >= 70 ? 60 :
    totalScore >= 50 ? 36 :
    totalScore >= 35 ? 18 : 0;
  const maxAmount = Math.floor(salary * multiplier / 1000) * 1000;

  // ── Interest Rate ─────────────────────────────────────────────────────────
  const loanType = data.loanType || 'personal';
  const baseRate = BASE_RATES[loanType] || 12.5;
  const rateDiscount = totalScore >= 80 ? 1.5 : totalScore >= 65 ? 0.5 : 0;
  const interestRate = Math.round((baseRate - rateDiscount) * 10) / 10;

  // ── EMI Calculation ───────────────────────────────────────────────────────
  const tenure = Number(data.loanTenure || 12);
  const principal = Math.min(loanAmount, maxAmount);
  const r = interestRate / 12 / 100;
  const emi = principal > 0 && r > 0
    ? Math.round(principal * r * Math.pow(1 + r, tenure) / (Math.pow(1 + r, tenure) - 1))
    : 0;

  return { status, score: totalScore, maxAmount, interestRate, emi, reasons, breakdown };
};
