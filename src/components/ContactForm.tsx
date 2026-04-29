import { Clock, MapPin, MessageCircle, Phone, Send, UserRound } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialForm: FormState = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

const ContactForm = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const validate = () => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 3) nextErrors.name = t('contact.errors.name');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = t('contact.errors.email');
    if (form.phone.trim().length < 7) nextErrors.phone = t('contact.errors.phone');
    if (form.message.trim().length < 10) nextErrors.message = t('contact.errors.message');
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setSent(true);
      setForm(initialForm);
      window.setTimeout(() => setSent(false), 3600);
    }, 850);
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  return (
    <section className="section contact" id="contact">
      <div className="container contact__grid">
        <motion.div className="contact__form-wrap" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }}>
          <div className="section-heading section-heading--left">
            <h2>{t('contact.title')}</h2>
            <p>{t('contact.subtitle')}</p>
          </div>
          <form className="contact-form glass-card" onSubmit={submit} noValidate>
            <label>
              <span>{t('contact.fullName')}</span>
              <input value={form.name} onChange={(event) => updateField('name', event.target.value)} required />
              {errors.name && <small>{errors.name}</small>}
            </label>
            <label>
              <span>{t('contact.email')}</span>
              <input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} required />
              {errors.email && <small>{errors.email}</small>}
            </label>
            <label>
              <span>{t('contact.phone')}</span>
              <input type="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} required />
              {errors.phone && <small>{errors.phone}</small>}
            </label>
            <label>
              <span>{t('contact.message')}</span>
              <textarea rows={4} value={form.message} onChange={(event) => updateField('message', event.target.value)} required />
              {errors.message && <small>{errors.message}</small>}
            </label>
            <button type="submit" className="btn btn--gold" disabled={loading}>
              {loading ? <span className="spinner" aria-hidden="true" /> : <Send aria-hidden="true" />}
              {loading ? t('contact.sending') : t('contact.submit')}
            </button>
          </form>
          <AnimatePresence>
            {sent && (
              <motion.div className="toast" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 24 }}>
                {t('contact.success')}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.aside className="contact-card glass-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.65, delay: 0.1 }}>
          <div className="contact-item">
            <Phone aria-hidden="true" />
            <span>{t('contact.phoneValue')}</span>
          </div>
          <div className="contact-item">
            <UserRound aria-hidden="true" />
            <span>{t('contact.person')}</span>
          </div>
          <div className="contact-item">
            <MessageCircle aria-hidden="true" />
            <span>{t('contact.whatsapp')}</span>
          </div>
          <a className="btn btn--whatsapp" href={`https://wa.me/18299160474?text=${encodeURIComponent(t('whatsapp.message'))}`} target="_blank" rel="noreferrer">
            <MessageCircle aria-hidden="true" />
            {t('contact.whatsappButton')}
          </a>
          <div className="contact-item">
            <Clock aria-hidden="true" />
            <span>{t('contact.hours')}</span>
          </div>
          <div className="contact-item">
            <MapPin aria-hidden="true" />
            <span>{t('contact.location')}</span>
          </div>
        </motion.aside>
      </div>
    </section>
  );
};

export default ContactForm;
