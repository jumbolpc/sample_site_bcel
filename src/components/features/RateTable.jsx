import { useState } from 'react';
import { useT } from '../../i18n/useT';
import Tabs from '../ui/Tabs';
import Table from '../ui/Table';
import rates from '../../data/rates.json';
import { formatCurrency } from '../../utils/formatCurrency';
import { formatDate } from '../../utils/formatDate';
import styles from './RateTable.module.css';

function RateTable() {
  const { t, lang } = useT();
  const fxTabLabel = t('home.rates.fxTab');
  const depositTabLabel = t('home.rates.depositTab');
  const [tab, setTab] = useState(fxTabLabel);

  const activeTab = [fxTabLabel, depositTabLabel].includes(tab) ? tab : fxTabLabel;

  const fxColumns = [
    {
      key: 'code',
      label: t('home.rates.fxCurrency'),
      render: (row) => `${row.code}${row.perUnit > 1 ? ` / ${row.perUnit.toLocaleString('en-US')}` : ''} — ${row.name[lang]}`,
    },
    { key: 'buy', label: t('home.rates.fxBuy'), render: (row) => formatCurrency(row.buy, 'LAK', lang) },
    { key: 'sell', label: t('home.rates.fxSell'), render: (row) => formatCurrency(row.sell, 'LAK', lang) },
  ];

  const depositColumns = [
    { key: 'termMonths', label: t('home.rates.depositTerm'), render: (row) => `${row.termMonths} ${t('home.rates.months')}` },
    { key: 'rateLak', label: t('home.rates.depositRateLak'), render: (row) => `${row.rateLak}%` },
    { key: 'rateUsd', label: t('home.rates.depositRateUsd'), render: (row) => `${row.rateUsd}%` },
  ];

  return (
    <div>
      <Tabs tabs={[fxTabLabel, depositTabLabel]} active={activeTab} onChange={setTab} />
      <div className={styles.panel}>
        <p className={styles.updatedAt}>
          {t('home.rates.updatedAt')}: {formatDate(rates.updatedAt, lang)}
        </p>
        {activeTab === fxTabLabel ? (
          <Table columns={fxColumns} rows={rates.fx.map((row) => ({ ...row, id: row.code }))} caption={t('home.rates.disclaimer')} />
        ) : (
          <Table
            columns={depositColumns}
            rows={rates.deposit.map((row) => ({ ...row, id: row.termMonths }))}
            caption={t('home.rates.disclaimer')}
          />
        )}
      </div>
    </div>
  );
}

export default RateTable;
