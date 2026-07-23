import { useMemo, useState } from 'react';
import { useT } from '../../i18n/useT';
import { calcDeposit } from '../../utils/calcDeposit';
import { formatCurrency } from '../../utils/formatCurrency';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Card from '../ui/Card';
import rates from '../../data/rates.json';
import styles from './DepositCalculator.module.css';

const TERM_OPTIONS = rates.deposit.map((row) => row.termMonths);

function defaultRateFor(termMonths) {
  return rates.deposit.find((row) => row.termMonths === termMonths)?.rateLak ?? rates.deposit[0].rateLak;
}

function DepositCalculator() {
  const { t, lang } = useT();
  const [amount, setAmount] = useState('50000000');
  const [termMonths, setTermMonths] = useState(String(TERM_OPTIONS[2] ?? TERM_OPTIONS[0]));
  const [rate, setRate] = useState(String(defaultRateFor(Number(TERM_OPTIONS[2] ?? TERM_OPTIONS[0]))));

  const principal = Number(amount);
  const annualRatePercent = Number(rate);
  const term = Number(termMonths);
  const isValid = principal > 0 && annualRatePercent >= 0 && term > 0;

  const simple = useMemo(() => (isValid ? calcDeposit({ principal, annualRatePercent, termMonths: term, compounding: 'simple' }) : null), [isValid, principal, annualRatePercent, term]);
  const compound = useMemo(() => (isValid ? calcDeposit({ principal, annualRatePercent, termMonths: term, compounding: 'compound' }) : null), [isValid, principal, annualRatePercent, term]);

  function handleTermChange(e) {
    const nextTerm = Number(e.target.value);
    setTermMonths(e.target.value);
    setRate(String(defaultRateFor(nextTerm)));
  }

  return (
    <div>
      <div className={styles.grid}>
        <Input
          label={t('investment.depositCalculator.amountLabel')}
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <Select
          label={t('investment.depositCalculator.termLabel')}
          value={termMonths}
          onChange={handleTermChange}
          options={TERM_OPTIONS.map((value) => ({ value: String(value), label: String(value) }))}
        />
        <Input
          label={t('investment.depositCalculator.rateLabel')}
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
      </div>

      {simple && compound && (
        <>
          <div className={styles.resultGrid}>
            <Card className={styles.resultCard}>
              <span className={styles.resultMode}>{t('investment.depositCalculator.simple')}</span>
              <div className={styles.resultRow}>
                <span className={styles.resultLabel}>{t('investment.depositCalculator.interestEarned')}</span>
                <span className={styles.resultValue}>{formatCurrency(simple.interest, 'LAK', lang)}</span>
              </div>
              <div className={styles.resultRow}>
                <span className={styles.resultLabel}>{t('investment.depositCalculator.maturityAmount')}</span>
                <span className={styles.resultValue}>{formatCurrency(simple.maturityAmount, 'LAK', lang)}</span>
              </div>
            </Card>
            <Card className={styles.resultCard}>
              <span className={styles.resultMode}>{t('investment.depositCalculator.compound')}</span>
              <div className={styles.resultRow}>
                <span className={styles.resultLabel}>{t('investment.depositCalculator.interestEarned')}</span>
                <span className={styles.resultValue}>{formatCurrency(compound.interest, 'LAK', lang)}</span>
              </div>
              <div className={styles.resultRow}>
                <span className={styles.resultLabel}>{t('investment.depositCalculator.maturityAmount')}</span>
                <span className={styles.resultValue}>{formatCurrency(compound.maturityAmount, 'LAK', lang)}</span>
              </div>
            </Card>
          </div>
          <p className={styles.disclaimer}>{t('investment.depositCalculator.disclaimer')}</p>
        </>
      )}
    </div>
  );
}

export default DepositCalculator;
