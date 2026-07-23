export function calcDeposit({ principal, annualRatePercent, termMonths, compounding = 'simple' }) {
  const annualRate = annualRatePercent / 100;

  if (compounding === 'compound') {
    const monthlyRate = annualRate / 12;
    const maturityAmount = principal * (1 + monthlyRate) ** termMonths;
    return { interest: maturityAmount - principal, maturityAmount };
  }

  const interest = principal * annualRate * (termMonths / 12);
  return { interest, maturityAmount: principal + interest };
}
