import type { ContactInquiry, ContactInquiryErrors } from '../types/site';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+\s().-]{8,}$/;

type ValidatedField = 'name' | 'email' | 'phone' | 'company' | 'message';

export const validateInquiryField = (field: ValidatedField, value: string): string | undefined => {
  const trimmedValue = value.trim();

  switch (field) {
    case 'name':
      return trimmedValue ? undefined : 'Vui lòng nhập họ và tên.';
    case 'email':
      if (!trimmedValue) return 'Vui lòng nhập email.';
      return emailPattern.test(trimmedValue) ? undefined : 'Email chưa đúng định dạng.';
    case 'phone':
      if (!trimmedValue) return 'Vui lòng nhập số điện thoại.';
      return phonePattern.test(trimmedValue) ? undefined : 'Số điện thoại chưa đúng định dạng.';
    case 'company':
      return trimmedValue ? undefined : 'Vui lòng nhập tên doanh nghiệp.';
    case 'message':
      return trimmedValue ? undefined : 'Vui lòng mô tả ngắn gọn yêu cầu của bạn.';
    default:
      return undefined;
  }
};

/** Fields are validated one step at a time so the visitor is not blocked by later questions. */
const stepFields: Record<1 | 2 | 3, ValidatedField[]> = {
  1: ['name', 'email', 'phone'],
  2: ['company'],
  3: ['message'],
};

export const validateInquiryStep = (step: 1 | 2 | 3, values: ContactInquiry): ContactInquiryErrors => {
  const errors: ContactInquiryErrors = {};

  stepFields[step].forEach((field) => {
    const error = validateInquiryField(field, values[field]);
    if (error) errors[field] = error;
  });

  return errors;
};
