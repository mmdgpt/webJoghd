import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeSummary,
  createInitialRows,
  detectRecommendedPlatform,
  formatPersianNumber,
  parseAmountInput,
  toEnglishDigits,
  toPersianDigits,
} from './calculator';

test('converts Persian and Arabic digits to English and back', () => {
  assert.equal(toEnglishDigits('۴۵۰,۰۰۰'), '450,000');
  assert.equal(toEnglishDigits('١٢٣٤٥'), '12345');
  assert.equal(toPersianDigits('12700000'), '۱۲۷۰۰۰۰۰');
});

test('formats Persian numbers with thousand separators', () => {
  assert.equal(formatPersianNumber(0), '۰');
  assert.equal(formatPersianNumber(8500000), '۸,۵۰۰,۰۰۰');
  assert.equal(formatPersianNumber(423333), '۴۲۳,۳۳۳');
});

test('parses valid English, Persian, and formatted amounts', () => {
  assert.deepEqual(parseAmountInput('1500000'), {
    valid: true,
    amount: 1500000,
    formattedInput: '۱,۵۰۰,۰۰۰',
  });
  assert.deepEqual(parseAmountInput('۴,۲۰۰,۰۰۰'), {
    valid: true,
    amount: 4200000,
    formattedInput: '۴,۲۰۰,۰۰۰',
  });
  assert.deepEqual(parseAmountInput(''), {
    valid: true,
    amount: 0,
    formattedInput: '',
  });
  assert.deepEqual(parseAmountInput('0'), {
    valid: true,
    amount: 0,
    formattedInput: '۰',
  });
});

test('rejects invalid text, negative numbers, decimals, and >12 digits', () => {
  assert.equal(parseAmountInput('abc').valid, false);
  assert.equal(parseAmountInput('-500').valid, false);
  assert.equal(parseAmountInput('12.5').valid, false);
  assert.equal(parseAmountInput('1234567890123').valid, false);
  assert.equal(parseAmountInput('123456789012').valid, true);
});

test('computes initial summary total, active categories, and daily average', () => {
  const rows = createInitialRows();
  const summary = computeSummary(rows);
  assert.equal(summary.totalToman, 12700000);
  assert.equal(summary.activeCount, 2);
  assert.equal(summary.dailyAverage, Math.round(12700000 / 30));
  assert.equal(summary.hasAnyError, false);
});

test('detects recommended platform for iOS, Android, and desktop', () => {
  assert.equal(
    detectRecommendedPlatform('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'),
    'pwa',
  );
  assert.equal(
    detectRecommendedPlatform('Mozilla/5.0 (Linux; Android 14; Pixel 8)'),
    'apk',
  );
  assert.equal(
    detectRecommendedPlatform('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)'),
    null,
  );
});
