import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { useT } from '../../i18n/useT';
import branches from '../../data/branches.json';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import styles from './BranchFinder.module.css';

function BranchFinder({ limit, showViewAllLink = false, showTypeFilter = false, showCount = false }) {
  const { t, lang } = useT();
  const [query, setQuery] = useState('');
  const [province, setProvince] = useState('');
  const [type, setType] = useState('');

  const provinceOptions = useMemo(() => {
    const seen = new Map();
    branches.forEach((branch) => {
      if (!seen.has(branch.provinceCode)) seen.set(branch.provinceCode, branch.province[lang]);
    });
    return [
      { value: '', label: t('home.branchFinder.allProvinces') },
      ...Array.from(seen, ([value, label]) => ({ value, label })),
    ];
  }, [lang, t]);

  const typeOptions = [
    { value: '', label: t('home.branchFinder.allTypes') },
    { value: 'branch', label: t('home.branchFinder.typeBranch') },
    { value: 'atm', label: t('home.branchFinder.typeAtm') },
  ];

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return branches.filter((branch) => {
      const matchesProvince = !province || branch.provinceCode === province;
      const matchesType = !type || branch.type === type;
      const matchesQuery =
        !q || branch.name[lang].toLowerCase().includes(q) || branch.address[lang].toLowerCase().includes(q);
      return matchesProvince && matchesType && matchesQuery;
    });
  }, [query, province, type, lang]);

  const visible = limit ? results.slice(0, limit) : results;

  return (
    <div>
      <div className={styles.controls}>
        <Input
          label={t('home.branchFinder.searchPlaceholder')}
          placeholder={t('home.branchFinder.searchPlaceholder')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select label={t('home.branchFinder.provinceLabel')} options={provinceOptions} value={province} onChange={(e) => setProvince(e.target.value)} />
        {showTypeFilter && (
          <Select label={t('home.branchFinder.typeLabel')} options={typeOptions} value={type} onChange={(e) => setType(e.target.value)} />
        )}
      </div>

      {showCount && (
        <p className={styles.count}>
          {t('home.branchFinder.foundPrefix')} {results.length} {t('home.branchFinder.foundUnit')}
        </p>
      )}

      {visible.length === 0 ? (
        <p className={styles.empty}>{t('home.branchFinder.noResults')}</p>
      ) : (
        <div className={styles.list}>
          {visible.map((branch) => (
            <div key={branch.id} className={styles.row}>
              <MapPin className={styles.icon} strokeWidth={2} aria-hidden="true" />
              <div className={styles.info}>
                <div className={styles.nameRow}>
                  <span className={styles.name}>{branch.name[lang]}</span>
                  <Badge tone={branch.type === 'branch' ? 'info' : 'neutral'}>
                    {branch.type === 'branch' ? t('home.branchFinder.typeBranch') : t('home.branchFinder.typeAtm')}
                  </Badge>
                </div>
                <p className={styles.address}>{branch.address[lang]}</p>
                <p className={styles.meta}>
                  {branch.phone} · {branch.hours}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {showViewAllLink && results.length > visible.length && (
        <div className={styles.viewAll}>
          <Button as={Link} to="/contact" variant="secondary">
            {t('home.branchFinder.viewAll')}
          </Button>
        </div>
      )}
    </div>
  );
}

export default BranchFinder;
