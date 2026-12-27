import {formatDate, formatDateTime} from './date-utility';

describe('date-utility', () => {
  describe('formatDate', () => {
    it('uses the one-based month, so December is not exported as November', () => {
      expect(formatDate(new Date(2026, 11, 27, 18, 39))).toBe('27.12.2026');
    });

    it('formats January as 01 instead of the zero-based 00', () => {
      expect(formatDate(new Date(2027, 0, 1))).toBe('01.01.2027');
    });

    it('pads day and month to two digits', () => {
      expect(formatDate(new Date(2026, 0, 5))).toBe('05.01.2026');
      expect(formatDate(new Date(2026, 8, 9))).toBe('09.09.2026');
    });

    it('keeps the last day of the year in the same year', () => {
      expect(formatDate(new Date(2026, 11, 31, 23, 59))).toBe('31.12.2026');
    });

    it('handles leap days', () => {
      expect(formatDate(new Date(2028, 1, 29))).toBe('29.02.2028');
    });
  });

  describe('formatDateTime', () => {
    it('appends padded local hours and minutes', () => {
      expect(formatDateTime(new Date(2026, 11, 27, 18, 39))).toBe('27.12.2026-18.39');
    });

    it('pads single-digit hours and minutes', () => {
      expect(formatDateTime(new Date(2026, 0, 5, 9, 7))).toBe('05.01.2026-09.07');
    });

    it('uses 24-hour clock values around midnight', () => {
      expect(formatDateTime(new Date(2027, 0, 1, 0, 0))).toBe('01.01.2027-00.00');
      expect(formatDateTime(new Date(2026, 11, 31, 23, 5))).toBe('31.12.2026-23.05');
    });
  });
});
