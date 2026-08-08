import { PhoneStatus } from './types';

/**
 * Validates and normalizes phone numbers securely.
 * STRICT RULE: Never generate, guess, or invent phone numbers.
 */
export function processPhoneNumber(rawPhone: string | null | undefined): {
  normalizedPhone: string | null;
  phoneStatus: PhoneStatus;
  displayStatusText: string;
} {
  if (!rawPhone || typeof rawPhone !== 'string' || !rawPhone.trim()) {
    return {
      normalizedPhone: null,
      phoneStatus: 'MISSING',
      displayStatusText: '📞 Phone unavailable',
    };
  }

  // Strip non-digit characters except leading plus
  const cleaned = rawPhone.trim();
  const digitsOnly = cleaned.replace(/\D/g, '');

  // Check Indian 10-digit standard or +91 standard
  if (digitsOnly.length === 10) {
    const normalized = `+91${digitsOnly}`;
    return {
      normalizedPhone: normalized,
      phoneStatus: 'VALID',
      displayStatusText: '📞 Phone available from provider',
    };
  } else if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    const normalized = `+${digitsOnly}`;
    return {
      normalizedPhone: normalized,
      phoneStatus: 'VALID',
      displayStatusText: '📞 Phone available from provider',
    };
  } else if (digitsOnly.length >= 7 && digitsOnly.length <= 15) {
    // Valid international length
    const normalized = cleaned.startsWith('+') ? `+${digitsOnly}` : `+${digitsOnly}`;
    return {
      normalizedPhone: normalized,
      phoneStatus: 'VALID',
      displayStatusText: '📞 Phone available from provider',
    };
  }

  return {
    normalizedPhone: null,
    phoneStatus: 'INVALID',
    displayStatusText: '⚠️ Phone needs verification',
  };
}

/**
 * Checks if a phone number can safely open WhatsApp.
 */
export function canOpenWhatsApp(phone: string | null, phoneStatus: PhoneStatus): boolean {
  if (phoneStatus !== 'VALID' || !phone) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10;
}

/**
 * Formats a phone number for display cleanly.
 */
export function formatPhoneDisplay(phone: string | null): string {
  if (!phone) return 'N/A';
  return phone;
}
