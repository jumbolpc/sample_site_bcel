import { useState } from 'react';
import { Calendar, Download } from 'lucide-react';
import { useT } from '../i18n/useT';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import PageHero from '../components/layout/PageHero';
import Section from '../components/layout/Section';
import Tabs from '../components/ui/Tabs';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Table from '../components/ui/Table';
import DepositCalculator from '../components/features/DepositCalculator';
import investment from '../data/investment.json';
import rates from '../data/rates.json';
import { getIcon } from '../utils/iconMap';
import { formatCurrency, formatNumber } from '../utils/formatCurrency';
import { formatDate } from '../utils/formatDate';
import { cx } from '../utils/cx';
import styles from './Investment.module.css';

function Investment() {
  const { t, lang } = useT();
  useDocumentMeta({ title: t('investment.hero.title'), description: t('investment.hero.subtitle') });
  const productsLabel = t('investment.tabs.products');
  const irLabel = t('investment.tabs.ir');
  const [tab, setTab] = useState(productsLabel);
  const activeTab = [productsLabel, irLabel].includes(tab) ? tab : productsLabel;

  const depositRateColumns = [
    { key: 'termMonths', label: t('services.loanCalculator.termLabel'), render: (row) => `${row.termMonths} ${t('home.rates.months')}` },
    { key: 'rateLak', label: t('home.rates.depositRateLak'), render: (row) => `${row.rateLak}%` },
    { key: 'rateUsd', label: t('home.rates.depositRateUsd'), render: (row) => `${row.rateUsd}%` },
  ];

  const financialColumns = [
    { key: 'year', label: t('investment.financials.year') },
    {
      key: 'totalAssetsBillionLak',
      label: t('investment.financials.totalAssets'),
      render: (row) => `${formatNumber(row.totalAssetsBillionLak, lang)} ${t('investment.financials.unitBillion')}`,
    },
    {
      key: 'netProfitBillionLak',
      label: t('investment.financials.netProfit'),
      render: (row) => `${formatNumber(row.netProfitBillionLak, lang)} ${t('investment.financials.unitBillion')}`,
    },
    { key: 'roe', label: t('investment.financials.roe'), render: (row) => `${row.roe}%` },
    { key: 'npl', label: t('investment.financials.npl'), render: (row) => `${row.npl}%` },
  ];

  const latestFinancials = investment.financials.at(-1);
  const isStockUp = investment.stock.changePercent >= 0;

  return (
    <main id="main-content">
      <PageHero title={t('investment.hero.title')} subtitle={t('investment.hero.subtitle')} />

      <Section tone="page">
        <div className={styles.tabsWrap}>
          <Tabs tabs={[productsLabel, irLabel]} active={activeTab} onChange={setTab} />
        </div>

        {activeTab === productsLabel && (
          <>
            <div className={styles.sectionBlock}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{t('investment.products.heading')}</h2>
              </div>
              <div className={styles.productGrid}>
                {investment.products.map((product) => {
                  const Icon = getIcon(product.icon);
                  return (
                    <Card key={product.id} className={styles.productCard}>
                      <Icon className={styles.productIcon} strokeWidth={2} aria-hidden="true" />
                      <h3 className={styles.productName}>{product.name[lang]}</h3>
                      <p className={styles.productDesc}>{product.desc[lang]}</p>
                    </Card>
                  );
                })}
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{t('investment.depositCalculator.heading')}</h2>
                <p className={styles.sectionSubtitle}>{t('investment.depositCalculator.subheading')}</p>
              </div>
              <DepositCalculator />
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{t('investment.depositRates.heading')}</h2>
              </div>
              <Table columns={depositRateColumns} rows={rates.deposit.map((row) => ({ ...row, id: row.termMonths }))} caption={t('home.rates.disclaimer')} />
            </div>
          </>
        )}

        {activeTab === irLabel && (
          <>
            <div className={styles.sectionBlock}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{t('investment.stock.heading')}</h2>
              </div>
              <Card className={styles.stockCard}>
                <div>
                  <div className={styles.stockCode}>{investment.stock.code}</div>
                  <div className={styles.stockExchange}>{investment.stock.exchange}</div>
                </div>
                <div className={styles.stockMetric}>
                  <span className={styles.stockMetricLabel}>{t('investment.stock.price')}</span>
                  <span className={styles.stockMetricValue}>{formatCurrency(investment.stock.price, investment.stock.currency, lang)}</span>
                </div>
                <div className={styles.stockMetric}>
                  <span className={styles.stockMetricLabel}>{t('investment.stock.change')}</span>
                  <span className={cx(styles.stockMetricValue, isStockUp ? styles.stockChangePositive : styles.stockChangeNegative)}>
                    {isStockUp ? '+' : ''}
                    {investment.stock.changePercent}%
                  </span>
                </div>
                <div className={styles.stockMetric}>
                  <span className={styles.stockMetricLabel}>{t('investment.stock.marketCap')}</span>
                  <span className={styles.stockMetricValue}>
                    {formatNumber(investment.stock.marketCapBillionLak, lang)} {t('investment.stock.unitBillion')}
                  </span>
                </div>
                <div className={styles.stockAsOf}>
                  {t('investment.stock.asOf')}: {formatDate(investment.stock.asOf, lang)}
                </div>
              </Card>
              <p className={styles.sectionSubtitle}>{t('investment.stock.disclaimer')}</p>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{t('investment.financials.heading')}</h2>
              </div>
              <div className={styles.kpiGrid}>
                <Card className={styles.kpiCard}>
                  <p className={styles.kpiLabel}>{t('investment.financials.totalAssets')}</p>
                  <p className={styles.kpiValue}>
                    {formatNumber(latestFinancials.totalAssetsBillionLak, lang)} {t('investment.financials.unitBillion')}
                  </p>
                </Card>
                <Card className={styles.kpiCard}>
                  <p className={styles.kpiLabel}>{t('investment.financials.netProfit')}</p>
                  <p className={styles.kpiValue}>
                    {formatNumber(latestFinancials.netProfitBillionLak, lang)} {t('investment.financials.unitBillion')}
                  </p>
                </Card>
                <Card className={styles.kpiCard}>
                  <p className={styles.kpiLabel}>{t('investment.financials.roe')}</p>
                  <p className={styles.kpiValue}>{latestFinancials.roe}%</p>
                </Card>
                <Card className={styles.kpiCard}>
                  <p className={styles.kpiLabel}>{t('investment.financials.npl')}</p>
                  <p className={styles.kpiValue}>{latestFinancials.npl}%</p>
                </Card>
              </div>
              <Table columns={financialColumns} rows={investment.financials.map((row) => ({ ...row, id: row.year }))} caption={t('investment.financials.disclaimer')} />
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{t('investment.shareholders.heading')}</h2>
              </div>
              <Card>
                <div className={styles.shareholderList}>
                  {investment.shareholders.map((holder) => (
                    <div key={holder.name[lang]} className={styles.shareholderRow}>
                      <div className={styles.shareholderTop}>
                        <span className={styles.shareholderName}>{holder.name[lang]}</span>
                        <span className={styles.shareholderPercent}>{holder.percent}%</span>
                      </div>
                      <div className={styles.barTrack}>
                        <div className={styles.barFill} style={{ width: `${holder.percent}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
              <p className={styles.sectionSubtitle}>{t('investment.shareholders.disclaimer')}</p>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{t('investment.reports.heading')}</h2>
              </div>
              <div className={styles.reportList}>
                {investment.reports.map((report) => (
                  <Card key={report.id} className={styles.reportRow} padding="var(--space-4)">
                    <div className={styles.reportInfo}>
                      <span className={styles.reportTitle}>{report.title[lang]}</span>
                      <div className={styles.reportMeta}>
                        <span className={styles.reportDate}>{formatDate(report.date, lang)}</span>
                        <span className={styles.reportDate}>· {t(`investment.reports.types.${report.type}`)}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download size={16} aria-hidden="true" />
                      {t('investment.reports.download')}
                    </Button>
                  </Card>
                ))}
              </div>
            </div>

            <div className={styles.sectionBlock}>
              <div className={styles.sectionHead}>
                <h2 className={styles.sectionTitle}>{t('investment.calendar.heading')}</h2>
              </div>
              <div className={styles.calendarList}>
                {investment.calendar.map((event) => (
                  <Card key={event.id} className={styles.calendarRow} padding="var(--space-4)">
                    <Calendar className={styles.calendarIcon} strokeWidth={2} aria-hidden="true" />
                    <span className={styles.calendarDate}>{formatDate(event.date, lang)}</span>
                    <span className={styles.calendarTitle}>{event.title[lang]}</span>
                  </Card>
                ))}
              </div>
            </div>
          </>
        )}
      </Section>
    </main>
  );
}

export default Investment;
