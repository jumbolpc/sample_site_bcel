import { useMemo, useState } from 'react';
import { useT } from '../../i18n/useT';
import { calcLoan } from '../../utils/calcLoan';
import { formatCurrency } from '../../utils/formatCurrency';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Card from '../ui/Card';
import Table from '../ui/Table';
import styles from './LoanCalculator.module.css';

const TERM_OPTIONS = [12, 24, 36, 48, 60];

function LoanCalculator() {
  const { t, lang } = useT();
  const [amount, setAmount] = useState('50000000');
  const [termMonths, setTermMonths] = useState('24');
  const [rate, setRate] = useState('9');

  const principal = Number(amount);
  const annualRatePercent = Number(rate);
  const term = Number(termMonths);
  const isValid = principal > 0 && annualRatePercent >= 0 && term > 0;

  const result = useMemo(() => {
    if (!isValid) return null;
    return calcLoan({ principal, annualRatePercent, termMonths: term });
  }, [isValid, principal, annualRatePercent, term]);

  const scheduleColumns = [
    { key: 'month', label: t('services.loanCalculator.month') },
    { key: 'payment', label: t('services.loanCalculator.payment'), render: (row) => formatCurrency(row.payment, 'LAK', lang) },
    { key: 'principal', label: t('services.loanCalculator.principal'), render: (row) => formatCurrency(row.principal, 'LAK', lang) },
    { key: 'interest', label: t('services.loanCalculator.interest'), render: (row) => formatCurrency(row.interest, 'LAK', lang) },
    { key: 'balance', label: t('services.loanCalculator.balance'), render: (row) => formatCurrency(row.balance, 'LAK', lang) },
  ];

  return (
    <div>
      <div className={styles.grid}>
        <Input
          label={t('services.loanCalculator.amountLabel')}
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <Select
          label={t('services.loanCalculator.termLabel')}
          value={termMonths}
          onChange={(e) => setTermMonths(e.target.value)}
          options={TERM_OPTIONS.map((value) => ({ value: String(value), label: String(value) }))}
        />
        <Input
          label={t('services.loanCalculator.rateLabel')}
          type="number"
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />
      </div>

      {result && (
        <>
          <div className={styles.resultCards}>
            <Card className={styles.resultCard}>
              <p className={styles.resultLabel}>{t('services.loanCalculator.monthlyPayment')}</p>
              <p className={styles.resultValue}>{formatCurrency(result.monthlyPayment, 'LAK', lang)}</p>
            </Card>
            <Card className={styles.resultCard}>
              <p className={styles.resultLabel}>{t('services.loanCalculator.totalInterest')}</p>
              <p className={styles.resultValue}>{formatCurrency(result.totalInterest, 'LAK', lang)}</p>
            </Card>
            <Card className={styles.resultCard}>
              <p className={styles.resultLabel}>{t('services.loanCalculator.totalPayment')}</p>
              <p className={styles.resultValue}>{formatCurrency(result.totalPayment, 'LAK', lang)}</p>
            </Card>
          </div>

          <h3 className={styles.scheduleHeading}>{t('services.loanCalculator.scheduleHeading')}</h3>
          <Table columns={scheduleColumns} rows={result.schedule.slice(0, 12)} caption={t('services.loanCalculator.disclaimer')} />
        </>
      )}
    </div>
  );
}

export default LoanCalculator;
