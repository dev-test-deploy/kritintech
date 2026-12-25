import { useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';

const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || '';

const isAnalyticsConfigured = () =>
  Boolean(GA_MEASUREMENT_ID && GA_MEASUREMENT_ID !== 'G-XXXXXXXXXX' && GA_MEASUREMENT_ID.startsWith('G-'));

export const initAnalytics = () => {
  if (typeof window === 'undefined' || !isAnalyticsConfigured()) return;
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
  if (typeof window !== 'undefined' && typeof window.gtag === 'function' && isAnalyticsConfigured()) {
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
    if (typeof window !== 'undefined' && typeof window.gtag === 'function' && isAnalyticsConfigured()) {
      window.gtag('config', GA_MEASUREMENT_ID, {
        page_path: location.pathname + location.search,
      });
    }
  }, [location]);

  const trackEvent = useCallback((action, category, label, value) => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function' && isAnalyticsConfigured()) {
      window.gtag('event', action, {
        event_category: category,
        event_label: label,
        value,
      });
    }
  }, []);

  const trackConversion = useCallback((conversionName, details = {}) => {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function' && isAnalyticsConfigured()) {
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
