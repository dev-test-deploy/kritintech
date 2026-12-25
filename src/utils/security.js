export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input.replace(/[&<>"'/]/g, (char) =>
    ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '/': '&#x2F;',
    })[char]
  );
};

export const validateEmail = (email) => {
  const re =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
  return typeof email === 'string' && email.length <= 254 && re.test(email.trim());
};

export const validatePhone = (phone) => {
  if (typeof phone !== 'string') return false;
  const digits = phone.replace(/\D/g, '');
  return /^[\d+\-\s()]+$/.test(phone) && digits.length >= 7 && digits.length <= 20;
};

export const checkRateLimit = (actionKey, maxAttempts = 4, windowMs = 60000) => {
  try {
    const now = Date.now();
    const storageKey = `rate_limit_${actionKey}`;
    const history = JSON.parse(localStorage.getItem(storageKey) || '[]').filter(
      (timestamp) => now - timestamp < windowMs
    );
    if (history.length >= maxAttempts) {
      throw new Error('Too many requests. Please try again in a minute.');
    }
    history.push(now);
    localStorage.setItem(storageKey, JSON.stringify(history));
    return true;
  } catch (err) {
    if (err.message && err.message.includes('Too many requests')) {
      throw err;
    }
    return true;
  }
};

export const getCsrfToken = () => {
  try {
    let token = sessionStorage.getItem('csrf_token');
    if (!token) {
      token =
        Math.random().toString(36).substring(2, 15) +
        Math.random().toString(36).substring(2, 15);
      sessionStorage.setItem('csrf_token', token);
    }
    return token;
  } catch {
    return 'kritin_csrf_fallback';
  }
};
