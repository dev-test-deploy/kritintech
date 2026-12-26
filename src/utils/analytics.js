import { useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { track } from '@vercel/analytics';

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

const isGAConfigured = () =>
  Boolean(GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX' && GA_MEASUREMENT_ID.startsWith('G-'));

export const initAnalytics = () => {
  if (typeof window === 'undefined' || !isGAConfigured()) return;
  if (window.gtag) return;

  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, {
    send_page_view: false,
  });
};

export const trackPageView = (path, title) => {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function' && isGAConfigured()) {
    window.gtag('config', GA_MEASUREMENT_ID, {
      page_path: path,
      page_title: title,
    });
  }
};

export const useAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    initAnalytics();
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function' && isGAConfigured()) {
      window.gtag('config', GA_MEASUREMENT_ID, {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);

  const trackEvent = useCallback((action, category, label, value) => {
    try {
      track(String(action).slice(0, 64), {
        category: String(category || 'Interaction').slice(0, 128),
        label: String(label || '').slice(0, 128),
        ...(value !== undefined ? { value } : {}),
      });
    } catch {
      // Ignore if analytics is blocked by browser privacy settings
    }

    if (typeof window !== 'undefined' && typeof window.gtag === 'function' && isGAConfigured()) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value,
      });
    }
  }, []);

  const trackConversion = useCallback((conversionName, details = {}) => {
    try {
      track('conversion', {
        name: String(conversionName).slice(0, 64),
        ...Object.fromEntries(
          Object.entries(details)
            .slice(0, 6)
            .map(([k, v]) => [k, typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' ? v : String(v)])
        ),
      });
    } catch {
      // Ignore if analytics is blocked
    }

    if (typeof window !== 'undefined' && typeof window.gtag === 'function' && isGAConfigured()) {
      window.gtag('event', 'conversion', {
        send_to: GA_MEASUREMENT_ID,
        event_category: 'Lead Generation',
        event_label: conversionName,
        ...details,
      });
    }
  }, []);

  return { trackEvent, trackConversion };
};
