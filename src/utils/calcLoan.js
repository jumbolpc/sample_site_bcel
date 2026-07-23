export function calcLoan({ principal, annualRatePercent, termMonths }) {
  const monthlyRate = annualRatePercent / 100 / 12;

  const monthlyPayment =
    monthlyRate === 0
      ? principal / termMonths
      : (principal * monthlyRate * (1 + monthlyRate) ** termMonths) / ((1 + monthlyRate) ** termMonths - 1);

  const schedule = [];
  let balance = principal;

  for (let month = 1; month <= termMonths; month += 1) {
    const interestPortion = balance * monthlyRate;
    const principalPortion = Math.min(monthlyPayment - interestPortion, balance);
    balance = Math.max(balance - principalPortion, 0);
    schedule.push({ month, payment: monthlyPayment, principal: principalPortion, interest: interestPortion, balance });
  }

  const totalPayment = monthlyPayment * termMonths;
  const totalInterest = totalPayment - principal;

  return { monthlyPayment, totalInterest, totalPayment, schedule };
}
