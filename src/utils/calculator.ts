export interface ExpenseRow {
  id: string;
  label: string;
  placeholder: string;
  amountInput: string;
  amount: number;
  hasError: boolean;
}

export interface CalculatorSummary {
  totalToman: number;
  activeCount: number;
  dailyAverage: number;
  hasAnyError: boolean;
}

export type DownloadPlatform = 'apk' | 'bazaar' | 'myket' | 'pwa';

export const CATEGORY_PLACEHOLDERS: readonly string[] = [
  'اجاره و قبض',
  'خرید و خوراک',
  'کافه و رستوران',
  'رفت‌وآمد',
  'قسط وام',
  'اینترنت و موبایل',
  'پوشاک',
  'تفریح و سینما',
  'ورزش و باشگاه',
  'درمان و سلامت',
];

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

export const MAX_AMOUNT_DIGITS = 12;

export function toEnglishDigits(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= 0x06f0 && code <= 0x06f9) {
      out += String.fromCharCode(48 + (code - 0x06f0));
    } else if (code >= 0x0660 && code <= 0x0669) {
      out += String.fromCharCode(48 + (code - 0x0660));
    } else {
      out += input[i];
    }
  }
  return out;
}

export function toPersianDigits(input: string | number): string {
  const str = String(input);
  let out = '';
  for (let i = 0; i < str.length; i += 1) {
    const code = str.charCodeAt(i);
    if (code >= 48 && code <= 57) {
      out += PERSIAN_DIGITS[code - 48];
    } else {
      out += str[i];
    }
  }
  return out;
}

export function formatPersianNumber(value: number): string {
  if (!Number.isFinite(value) || value <= 0) {
    return '۰';
  }
  const rounded = Math.round(value);
  const withCommas = rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return toPersianDigits(withCommas);
}

export interface ParsedAmountResult {
  valid: boolean;
  amount: number;
  formattedInput: string;
}

/**
 * Parses a user-entered Toman amount supporting Persian, Arabic, and English digits
 * plus optional commas/spaces. Rejects negative numbers, decimals, letters, or > 12 digits.
 */
export function parseAmountInput(raw: string): ParsedAmountResult {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { valid: true, amount: 0, formattedInput: '' };
  }

  const normalized = toEnglishDigits(trimmed).replace(/[,٬،\s_]/g, '');
  if (!/^\d+$/.test(normalized)) {
    return { valid: false, amount: 0, formattedInput: raw };
  }

  const strippedZeros = normalized.replace(/^0+(?=\d)/, '');
  if (strippedZeros.length > MAX_AMOUNT_DIGITS) {
    return { valid: false, amount: 0, formattedInput: raw };
  }

  const amount = Number(strippedZeros);
  if (!Number.isSafeInteger(amount)) {
    return { valid: false, amount: 0, formattedInput: raw };
  }

  return {
    valid: true,
    amount,
    formattedInput: amount === 0 ? '۰' : formatPersianNumber(amount),
  };
}

export function createInitialRows(): ExpenseRow[] {
  return [
    {
      id: 'row-1',
      label: 'اجاره و قبض',
      placeholder: CATEGORY_PLACEHOLDERS[0],
      amountInput: formatPersianNumber(8500000),
      amount: 8500000,
      hasError: false,
    },
    {
      id: 'row-2',
      label: 'خرید و خوراک',
      placeholder: CATEGORY_PLACEHOLDERS[1],
      amountInput: formatPersianNumber(4200000),
      amount: 4200000,
      hasError: false,
    },
    {
      id: 'row-3',
      label: '',
      placeholder: CATEGORY_PLACEHOLDERS[2],
      amountInput: '',
      amount: 0,
      hasError: false,
    },
  ];
}

export function computeSummary(rows: readonly ExpenseRow[]): CalculatorSummary {
  let totalToman = 0;
  let activeCount = 0;
  let hasAnyError = false;

  for (const row of rows) {
    if (row.hasError) {
      hasAnyError = true;
      continue;
    }
    if (row.amount > 0) {
      totalToman += row.amount;
      activeCount += 1;
    }
  }

  const dailyAverage = totalToman > 0 ? Math.round(totalToman / 30) : 0;

  return {
    totalToman,
    activeCount,
    dailyAverage,
    hasAnyError,
  };
}

export function detectRecommendedPlatform(userAgent: string): DownloadPlatform | null {
  const ua = userAgent.toLowerCase();
  if (/iphone|ipad|ipod/.test(ua)) {
    return 'pwa';
  }
  if (/android/.test(ua)) {
    return 'apk';
  }
  return null;
}
