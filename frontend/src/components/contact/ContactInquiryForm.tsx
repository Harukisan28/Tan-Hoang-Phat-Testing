import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CircleCheck, Send } from 'lucide-react';
import { audienceOptions, industryOptions, inquirySteps, positionOptions, provinceOptions } from '../../data/contactOptions';
import type { ContactInquiry, ContactInquiryErrors } from '../../types/site';
import { validateInquiryField, validateInquiryStep } from '../../utils/validation';
import styles from './ContactInquiryForm.module.css';

const initialValues: ContactInquiry = {
  audience: 'new',
  name: '',
  email: '',
  phone: '',
  company: '',
  position: '',
  industry: '',
  province: '',
  interests: [],
  message: '',
};

interface ContactInquiryFormProps {
  /** Product categories from the catalogue, offered as the "what do you need" list. */
  interestOptions: string[];
}

export function ContactInquiryForm({ interestOptions }: ContactInquiryFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [values, setValues] = useState<ContactInquiry>(initialValues);
  const [errors, setErrors] = useState<ContactInquiryErrors>({});
  const [status, setStatus] = useState<'editing' | 'sending' | 'sent'>('editing');

  const update = (field: keyof ContactInquiry, value: string | string[]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      const key = field as keyof ContactInquiryErrors;
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const validateOnBlur = (field: 'name' | 'email' | 'phone' | 'company' | 'message') => {
    const error = validateInquiryField(field, values[field]);
    setErrors((current) => ({ ...current, [field]: error }));
  };

  const goNext = () => {
    const nextErrors = validateInquiryStep(step, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setStep((current) => (current === 3 ? current : ((current + 1) as 2 | 3)));
  };

  const goBack = () => setStep((current) => (current === 1 ? current : ((current - 1) as 1 | 2)));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (step < 3) {
      goNext();
      return;
    }

    const nextErrors = validateInquiryStep(3, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus('sending');
    window.setTimeout(() => setStatus('sent'), 700);
  };

  const toggleInterest = (interest: string) => {
    const interests = values.interests.includes(interest)
      ? values.interests.filter((item) => item !== interest)
      : [...values.interests, interest];
    update('interests', interests);
  };

  const fieldError = (field: keyof ContactInquiryErrors) => (
    errors[field] ? <span className={styles.error} id={`${field}-error`}>{errors[field]}</span> : null
  );

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setStep(1);
    setStatus('editing');
  };

  if (status === 'sent') {
    return (
      <div className={styles.panel}>
        <div className={styles.success} role="status">
          <span className={styles.successIcon}><CircleCheck aria-hidden="true" size={24} /></span>
          <h2>Đã gửi yêu cầu</h2>
          <p>
            Cảm ơn bạn đã kết nối. Tân Hoàng Phát sẽ phản hồi qua email hoặc điện thoại trong vòng 24 giờ làm việc,
            tuỳ theo mức độ phức tạp của yêu cầu.
          </p>
          <button type="button" className={styles.back} onClick={resetForm}>Gửi yêu cầu khác</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <header className={styles.head}>
        <h1 className={styles.title}>Liên hệ</h1>
        <p className={styles.sub}>
          Hãy chia sẻ yêu cầu của bạn bằng cách điền vào biểu mẫu bên dưới. Chúng tôi sẵn sàng hỗ trợ và kết nối với bạn.
        </p>
      </header>

      <ol className={styles.progress} aria-live="polite">
        {inquirySteps.map((item) => {
          const state = item.id === step ? styles.progressCurrent : item.id < step ? styles.progressDone : '';
          return (
            <li key={item.id} className={state}>
              <span className={styles.progressIndex} aria-hidden="true">{item.id}</span>
              <span>{item.label}</span>
              {item.id === step && <span className="sr-only">(bước hiện tại)</span>}
            </li>
          );
        })}
      </ol>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {step === 1 && (
          <>
            <div className={styles.tabs} role="group" aria-label="Bạn là">
              {audienceOptions.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`${styles.tab} ${values.audience === option.id ? styles.tabActive : ''}`.trim()}
                  aria-pressed={values.audience === option.id}
                  onClick={() => update('audience', option.id)}
                >
                  {option.label}
                </button>
              ))}
            </div>

            <div className={styles.fields}>
              <label className={styles.field}>
                <span className={styles.label}>Họ và tên <b className={styles.required} aria-hidden="true">*</b></span>
                <input
                  className={styles.control}
                  name="name"
                  value={values.name}
                  autoComplete="name"
                  onChange={(event) => update('name', event.target.value)}
                  onBlur={() => validateOnBlur('name')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {fieldError('name')}
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Email <b className={styles.required} aria-hidden="true">*</b></span>
                <input
                  className={styles.control}
                  name="email"
                  type="email"
                  value={values.email}
                  autoComplete="email"
                  onChange={(event) => update('email', event.target.value)}
                  onBlur={() => validateOnBlur('email')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {fieldError('email')}
              </label>

              <label className={styles.field}>
                <span className={styles.label}>Số điện thoại <b className={styles.required} aria-hidden="true">*</b></span>
                <input
                  className={styles.control}
                  name="phone"
                  type="tel"
                  value={values.phone}
                  autoComplete="tel"
                  onChange={(event) => update('phone', event.target.value)}
                  onBlur={() => validateOnBlur('phone')}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'phone-error' : undefined}
                />
                {fieldError('phone')}
              </label>
            </div>
          </>
        )}

        {step === 2 && (
          <div className={styles.fields}>
            <label className={styles.field}>
              <span className={styles.label}>Tên doanh nghiệp <b className={styles.required} aria-hidden="true">*</b></span>
              <input
                className={styles.control}
                name="company"
                value={values.company}
                autoComplete="organization"
                onChange={(event) => update('company', event.target.value)}
                onBlur={() => validateOnBlur('company')}
                aria-invalid={Boolean(errors.company)}
                aria-describedby={errors.company ? 'company-error' : undefined}
              />
              {fieldError('company')}
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Chức danh</span>
              <select
                className={styles.control}
                name="position"
                value={values.position}
                onChange={(event) => update('position', event.target.value)}
              >
                <option value="">-- Chọn chức danh --</option>
                {positionOptions.map((position) => <option key={position} value={position}>{position}</option>)}
              </select>
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Ngành / Lĩnh vực</span>
              <select
                className={styles.control}
                name="industry"
                value={values.industry}
                onChange={(event) => update('industry', event.target.value)}
              >
                <option value="">-- Chọn ngành / lĩnh vực --</option>
                {industryOptions.map((industry) => <option key={industry} value={industry}>{industry}</option>)}
              </select>
            </label>

            <label className={styles.field}>
              <span className={styles.label}>Tỉnh / Thành phố</span>
              <select
                className={styles.control}
                name="province"
                value={values.province}
                onChange={(event) => update('province', event.target.value)}
              >
                <option value="">-- Chọn tỉnh / thành phố --</option>
                {provinceOptions.map((province) => <option key={province} value={province}>{province}</option>)}
              </select>
            </label>
          </div>
        )}

        {step === 3 && (
          <div className={styles.fields}>
            <fieldset className={styles.fieldset}>
              <legend className={styles.label}>Hạng mục quan tâm</legend>
              <div className={styles.chips}>
                {interestOptions.map((interest) => {
                  const isChecked = values.interests.includes(interest);
                  return (
                    <label
                      key={interest}
                      className={`${styles.chip} ${isChecked ? styles.chipChecked : ''}`.trim()}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleInterest(interest)}
                      />
                      {interest}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <label className={styles.field}>
              <span className={styles.label}>Lời nhắn <b className={styles.required} aria-hidden="true">*</b></span>
              <textarea
                className={styles.control}
                name="message"
                rows={5}
                value={values.message}
                placeholder="Kích thước, vật liệu, số lượng hoặc tiến độ bạn cần."
                onChange={(event) => update('message', event.target.value)}
                onBlur={() => validateOnBlur('message')}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {fieldError('message')}
            </label>
          </div>
        )}

        <div className={styles.actions}>
          {step > 1 && (
            <button type="button" className={styles.back} onClick={goBack}>
              <ArrowLeft aria-hidden="true" size={16} />
              Quay lại
            </button>
          )}
          <button type="submit" className={styles.primary} disabled={status === 'sending'}>
            <span>{step === 3 ? (status === 'sending' ? 'Đang gửi...' : 'Gửi yêu cầu') : 'Tiếp tục'}</span>
            {step === 3
              ? <Send aria-hidden="true" size={16} />
              : <ArrowRight aria-hidden="true" size={16} />}
          </button>
        </div>

        <p className={styles.requiredNote}>Trường có dấu * là bắt buộc.</p>
      </form>
    </div>
  );
}
