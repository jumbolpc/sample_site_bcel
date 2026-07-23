import { describe, expect, it } from 'vitest';
import { calcDeposit } from './calcDeposit';

describe('calcDeposit', () => {
  it('computes simple interest with the standard pro-rata formula', () => {
    const principal = 50_000_000;
    const annualRatePercent = 6;
    const termMonths = 12;
    const expectedInterest = principal * (annualRatePercent / 100) * (termMonths / 12);

    const { interest, maturityAmount } = calcDeposit({ principal, annualRatePercent, termMonths, compounding: 'simple' });

    expect(interest).toBeCloseTo(expectedInterest, 6);
    expect(maturityAmount).toBeCloseTo(principal + expectedInterest, 6);
  });

  it('computes compound interest with monthly compounding', () => {
    const principal = 50_000_000;
    const annualRatePercent = 6;
    const termMonths = 12;
    const monthlyRate = annualRatePercent / 100 / 12;
    const expectedMaturity = principal * (1 + monthlyRate) ** termMonths;

    const { maturityAmount } = calcDeposit({ principal, annualRatePercent, termMonths, compounding: 'compound' });

    expect(maturityAmount).toBeCloseTo(expectedMaturity, 6);
  });

  it('yields more interest compounded than simple, for the same term and rate', () => {
    const inputs = { principal: 20_000_000, annualRatePercent: 5.5, termMonths: 24 };

    const simple = calcDeposit({ ...inputs, compounding: 'simple' });
    const compound = calcDeposit({ ...inputs, compounding: 'compound' });

    expect(compound.interest).toBeGreaterThan(simple.interest);
  });

  it('returns zero interest at a 0% rate regardless of compounding mode', () => {
    const inputs = { principal: 10_000_000, annualRatePercent: 0, termMonths: 6 };

    expect(calcDeposit({ ...inputs, compounding: 'simple' }).interest).toBeCloseTo(0, 6);
    expect(calcDeposit({ ...inputs, compounding: 'compound' }).interest).toBeCloseTo(0, 6);
  });
});
