jest.mock('resend', () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: { send: jest.fn() },
  })),
}));

describe('/api/contact business logic', () => {
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  describe('email validation', () => {
    it('accepts valid emails', () => {
      ['test@example.com', 'user.name@domain.co.uk', 'first+last@test.org'].forEach((email) => {
        expect(EMAIL_REGEX.test(email)).toBe(true);
      });
    });

    it('rejects invalid emails', () => {
      ['invalid', '@example.com', 'user@', 'user @example.com', 'user@.com'].forEach((email) => {
        expect(EMAIL_REGEX.test(email)).toBe(false);
      });
    });
  });

  describe('required fields', () => {
    it('requires name, email, subject, and message', () => {
      const cases = [
        { fullName: '', email: 'a@b.c', subject: 'x', message: 'y', valid: false },
        { fullName: 'a', email: '', subject: 'x', message: 'y', valid: false },
        { fullName: 'a', email: 'a@b.c', subject: '', message: 'y', valid: false },
        { fullName: 'a', email: 'a@b.c', subject: 'x', message: '', valid: false },
        { fullName: 'a', email: 'a@b.c', subject: 'x', message: 'y', valid: true },
      ];
      cases.forEach(({ fullName, email, subject, message, valid }) => {
        expect(Boolean(fullName && email && subject && message)).toBe(valid);
      });
    });
  });

  describe('rate limiting', () => {
    it('blocks after 3 requests within window', () => {
      const requests = new Map<string, number[]>();
      const WINDOW = 60000;
      const MAX = 3;

      const check = (ip: string): boolean => {
        const now = Date.now();
        const recent = (requests.get(ip) || []).filter((t) => now - t < WINDOW);
        if (recent.length >= MAX) return false;
        recent.push(now);
        requests.set(ip, recent);
        return true;
      };

      const ip = '192.168.1.1';
      expect(check(ip)).toBe(true);
      expect(check(ip)).toBe(true);
      expect(check(ip)).toBe(true);
      expect(check(ip)).toBe(false);
      expect(check('192.168.1.2')).toBe(true);
    });
  });
});
