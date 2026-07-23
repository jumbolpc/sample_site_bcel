import { useEffect, useRef, useState } from 'react';
import { useT } from '../../i18n/useT';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Textarea from '../ui/Textarea';
import Checkbox from '../ui/Checkbox';
import Button from '../ui/Button';
import Toast from '../ui/Toast';
import styles from './ContactForm.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_STATE = { name: '', email: '', phone: '', subject: 'general', message: '', consent: false };

function ContactForm() {
  const { t } = useT();
  const [values, setValues] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const subjectOptions = [
    { value: 'general', label: t('contact.form.subjectOptions.general') },
    { value: 'product', label: t('contact.form.subjectOptions.product') },
    { value: 'complaint', label: t('contact.form.subjectOptions.complaint') },
    { value: 'partnership', label: t('contact.form.subjectOptions.partnership') },
  ];

  function validate() {
    const next = {};
    if (!values.name.trim()) next.name = t('contact.form.errors.required');
    if (!values.email.trim()) next.email = t('contact.form.errors.required');
    else if (!EMAIL_PATTERN.test(values.email)) next.email = t('contact.form.errors.email');

    const phoneDigits = values.phone.replace(/\D/g, '');
    if (values.phone.trim() && (phoneDigits.length < 8 || phoneDigits.length > 12)) {
      next.phone = t('contact.form.errors.phone');
    }

    if (!values.message.trim()) next.message = t('contact.form.errors.required');
    else if (values.message.trim().length < 10) next.message = t('contact.form.errors.messageMin');

    if (!values.consent) next.consent = t('contact.form.errors.consent');

    return next;
  }

  function handleChange(field) {
    return (eventOrValue) => {
      const value = typeof eventOrValue === 'boolean' ? eventOrValue : eventOrValue.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        if (!prev[field]) return prev;
        const next = { ...prev };
        delete next[field];
        return next;
      });
    };
  }

  function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setValues(INITIAL_STATE);
      setErrors({});
      setToastOpen(true);
      clearTimeout(toastTimer.current);
      toastTimer.current = setTimeout(() => setToastOpen(false), 4000);
    }, 800);
  }

  return (
    <>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.row}>
          <Input label={t('contact.form.nameLabel')} required value={values.name} onChange={handleChange('name')} error={errors.name} />
          <Input
            label={t('contact.form.emailLabel')}
            type="email"
            required
            value={values.email}
            onChange={handleChange('email')}
            error={errors.email}
          />
        </div>
        <div className={styles.row}>
          <Input label={t('contact.form.phoneLabel')} type="tel" value={values.phone} onChange={handleChange('phone')} error={errors.phone} />
          <Select label={t('contact.form.subjectLabel')} options={subjectOptions} value={values.subject} onChange={handleChange('subject')} />
        </div>
        <Textarea
          label={t('contact.form.messageLabel')}
          required
          value={values.message}
          onChange={handleChange('message')}
          error={errors.message}
        />
        <Checkbox
          label={t('contact.form.consentLabel')}
          checked={values.consent}
          onChange={handleChange('consent')}
          required
          error={errors.consent}
        />
        <div className={styles.actions}>
          <Button type="submit" disabled={submitting}>
            {submitting ? t('contact.form.submitting') : t('contact.form.submitButton')}
          </Button>
          <p className={styles.demoNotice}>{t('contact.form.demoNotice')}</p>
        </div>
      </form>

      {toastOpen && (
        <div className={styles.toastStack}>
          <Toast tone="success" message={t('contact.form.successMessage')} onClose={() => setToastOpen(false)} />
        </div>
      )}
    </>
  );
}

export default ContactForm;
