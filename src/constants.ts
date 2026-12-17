export const PHONE_DISPLAY = '407-484-5013';
export const PHONE_INTL = '+14074845013';
export const PHONE_TEL = `tel:${PHONE_INTL}`;

export const SERVICE_OPTIONS = [
  'AC repair',
  'Heating service',
  'Maintenance / replacement',
  'Something else',
] as const;

export type ServiceOption = (typeof SERVICE_OPTIONS)[number];
