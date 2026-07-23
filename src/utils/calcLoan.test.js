import { describe, expect, it } from 'vitest';
import { calcLoan } from './calcLoan';

describe('calcLoan', () => {
  it('matches the closed-form annuity formula', () => {
    const principal = 120_000_000;
    const annualRatePercent = 9;
    const termMonths = 24;
    const r = annualRatePercent / 100 / 12;
    const expectedPayment = (principal * r * (1 + r) ** termMonths) / ((1 + r) ** termMonths - 1);

    const { monthlyPayment } = calcLoan({ principal, annualRatePercent, termMonths });

    expect(monthlyPayment).toBeCloseTo(expectedPayment, 6);
  });

  it('falls back to a flat split when the rate is 0%', () => {
    const { monthlyPayment, totalInterest } = calcLoan({ principal: 60_000_000, annualRatePercent: 0, termMonths: 12 });

    expect(monthlyPayment).toBeCloseTo(5_000_000, 6);
    expect(totalInterest).toBeCloseTo(0, 6);
  });

  it('fully amortizes: balance reaches zero after the last installment', () => {
    const { schedule } = calcLoan({ principal: 85_000_000, annualRatePercent: 11.5, termMonths: 36 });

    expect(schedule).toHaveLength(36);
    expect(schedule.at(-1).balance).toBeCloseTo(0, 6);
  });

  it('sums principal portions back to the original loan amount', () => {
    const principal = 45_500_000;
    const { schedule } = calcLoan({ principal, annualRatePercent: 7.25, termMonths: 18 });

    const principalSum = schedule.reduce((sum, row) => sum + row.principal, 0);

    expect(principalSum).toBeCloseTo(principal, 6);
  });

  it('keeps totalPayment consistent with monthlyPayment * termMonths', () => {
    const termMonths = 48;
    const { monthlyPayment, totalPayment } = calcLoan({ principal: 200_000_000, annualRatePercent: 8.2, termMonths });

    expect(totalPayment).toBeCloseTo(monthlyPayment * termMonths, 6);
  });
});
